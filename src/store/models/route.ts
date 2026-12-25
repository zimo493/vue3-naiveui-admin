import { type MenuOption } from "naive-ui";
import { store } from "@/store";
import { router } from "@/router";
import { useAuthStoreHook } from "..";
import MenuAPI from "@/api/system/menu";
import constantRoutes from "@/router/modules/routes";
import { $t, isHttpUrl, joinPaths, processMenu, parseDynamicRoutes, toRouteVO } from "@/utils";

/**
 * 权限快照刷新的单飞 Promise
 * 值为 null 时表示当前没有正在进行的刷新任务
 */
let _snapshotPromise: Promise<boolean> | null = null;

export const useRouteStore = defineStore("route-store", {
  state: (): Status.Routes => ({
    menus: [],
    routes: [],
    activeMenu: "",
    isInitAuthRoute: false,
  }),

  actions: {
    /**
     * 刷新权限快照（单飞模式），进行中的请求会被复用
     *
     * @returns 初始化是否成功
     */
    reloadPermissionSnapshotOnce(): Promise<boolean> {
      // 已有进行中的任务，直接复用，防止重复请求
      if (_snapshotPromise) return _snapshotPromise;

      _snapshotPromise = this.initAuthRoute()
        .catch(() => false) // 捕获 initAuthRoute 未处理的异常，统一返回 false
        .finally(() => {
          // 任务结束后无论成败都清空，允许下次正常触发
          _snapshotPromise = null;
        });

      return _snapshotPromise;
    },

    /**
     * 拉取用户信息并完整初始化动态路由与菜单
     *
     * @returns 初始化是否成功
     */
    async initAuthRoute(): Promise<boolean> {
      // 重置标志，确保路由守卫在本次初始化完成前不会放行
      this.isInitAuthRoute = false;

      const authStore = useAuthStoreHook();

      // 1: 获取用户信息（角色、权限等）
      try {
        await authStore.getUserInfo();
      } catch {
        // 获取失败通常意味着 Token 失效，清除登录态，由守卫跳转登录页
        await authStore.resetAuthStore();

        return false;
      }

      // 2: 获取当前用户有权访问的动态路由列表
      const data = await MenuAPI.getRoutes();

      if (!data) {
        window.$message?.error("获取路由失败!");

        return false;
      }

      // 3: 注册路由 & 生成菜单
      try {
        // 注册动态路由到 Vue Router，同时设置各级 redirect
        this.createRoutes(data);

        // 将常量路由中的公共页面（首页、个人中心等）转换为 RouteVO，
        // 与动态路由合并后统一生成侧边菜单，确保公共页面也出现在菜单中
        // 注意：Root（"/"）本身是 Layout 容器，不作为菜单项，只取其 children
        const publicRoutes: AppRoute.RouteVO[] = constantRoutes
          .flatMap((route) => (route.path === "/" && route.children ? route.children : route))
          .map(toRouteVO);

        this.createMenus(publicRoutes.concat(data));

        // 标记初始化完成，路由守卫后续调用可直接放行
        this.isInitAuthRoute = true;

        return true;
      } catch (error) {
        console.error("[Route]: 初始化路由失败", error);
        // 临时调试：把真实异常一并显示出来便于定位（问题解决后改回 $t("message.initRouteError")）
        const reason = error instanceof Error ? error.message : String(error);

        window.$message?.error(`${$t("message.initRouteError")} ${reason}`);

        return false;
      }
    },

    /**
     * 注册动态路由并保存合并后的路由快照
     *
     * setRedirect 必须在路由拍平前执行，否则树形层级已被破坏
     */
    createRoutes(userRoutes: AppRoute.RouteVO[]) {
      if (!userRoutes.length) return;

      // 先设置 redirect，再拍平（保证树形结构完整时进行递归）
      this.setRedirect(userRoutes);

      const routes = parseDynamicRoutes(userRoutes);

      routes.forEach((route) => router.addRoute(route));

      // 保存完整路由快照（常量 + 动态），供面包屑、标签页等功能使用
      this.routes = constantRoutes.concat(routes);
    },

    /**
     * 为有子路由的节点设置默认重定向到第一个非外链子路由
     */
    setRedirect(routes: AppRoute.RouteVO[], parentPath = "") {
      for (const route of routes) {
        // 外链路由不参与 redirect 逻辑
        if (isHttpUrl(route.path)) continue;

        const currentPath = joinPaths(parentPath, route.path);

        if (route.children?.length) {
          // 找第一个非外链子路由作为 redirect 目标
          const firstValid = route.children.find((item) => !isHttpUrl(item.path));

          if (firstValid) {
            route.redirect = joinPaths(currentPath, firstValid.path);
          }

          // 递归处理子层级
          this.setRedirect(route.children, currentPath);
        }
      }
    },

    /**
     * 根据路由列表生成侧边菜单数据
     */
    createMenus(userRoutes: AppRoute.RouteVO[]) {
      this.menus = userRoutes
        .flatMap((route) => processMenu(route))
        .filter((menu): menu is MenuOption => menu.key !== undefined) as any;
    },

    /**
     * 设置当前高亮的菜单项 key，相同 key 不重复赋值
     */
    setActiveMenu(key: string) {
      if (key && key !== this.activeMenu) {
        this.activeMenu = key;
      }
    },

    /**
     * 移除所有非常量路由，退出登录或切换账号时调用
     */
    resetDynamicRoutes() {
      // 构建常量路由 name 白名单（含一级子路由，如 Home、Profile）
      const constantNames = new Set(
        constantRoutes.flatMap((route) => [
          route.name,
          ...(route.children?.map((c) => c.name) ?? []),
        ]),
      );

      // 移除所有不在白名单中的路由
      router.getRoutes().forEach((route) => {
        if (route.name && !constantNames.has(route.name)) {
          router.removeRoute(route.name);
        }
      });
    },

    /**
     * 完整重置路由模块：移除动态路由 + 重置 store 状态至初始值
     *
     * 应在以下时机调用：
     * - 用户主动退出登录
     * - Token 失效被动登出
     * - 切换账号前的清理
     *
     * 调用顺序：先 resetDynamicRoutes（操作 Vue Router），
     * 再 $reset（清空 Pinia state），避免组件在 state 清空后
     * 仍短暂读取到旧的菜单/路由数据
     */
    resetRouteStore() {
      this.resetDynamicRoutes();
      this.$reset();
    },
  },
});

/**
 * 在 setup 外部（如路由守卫）获取 route store 实例的便捷函数
 */
export const useRouteStoreHook = () => useRouteStore(store);
