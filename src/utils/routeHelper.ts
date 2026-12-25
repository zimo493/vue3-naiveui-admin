import { RouterLink, type RouteRecordRaw } from "vue-router";
import { type MenuOption, NEllipsis } from "naive-ui";
import { $t, isHttpUrl, renderIcon } from ".";
import { defaultIcon } from "@/modules/assets";

// 菜单/路由递归最大深度，超出时打印警告并终止递归
const MAX_DEPTH = 5;

// Vite import.meta.glob 预扫描的视图模块
const viewModules = import.meta.glob("@/views/**/*.vue");

// #region 工具函数

// 判断 component 字段是否为字符串占位符 "Layout"
const isLayoutComponent = (component: unknown): boolean => component === "Layout";

// 按 src/views 相对路径查找懒加载模块，缺失时降级为 404 页面

const resolveComponent = (compStr: string) => {
  const normalizedPath = compStr.replace(/^\/+|\/+$/g, "");
  const modulePath = viewModules[`/src/views/${normalizedPath}.vue`];

  if (modulePath) return modulePath;

  console.warn(`[Route Setup]: 视图组件缺失 /src/views/${normalizedPath}`);

  return () => import("@/views/internal/error/404");
};

/**
 * 拼接路径段并确保以 "/" 开头且段间无重复斜杠
 */
export const joinPaths = (...paths: string[]): string =>
  "/" +
  paths
    .map((p) => p.replace(/^\/+|\/+$/g, "")) // 去除每段首尾斜杠
    .filter(Boolean)
    .join("/");

// 解析外链地址：http(s) 原样返回，站内路径补全为当前站点 hash 地址
const resolveExternalUrl = (url: string): string =>
  isHttpUrl(url) ? url : `${window.location.origin}${window.location.pathname}#${url}`;

// 外链菜单跳转地址：优先取 meta.externalUrl，回退到 path 上的 http(s) 地址
const menuExternalUrl = (route: AppRoute.RouteVO): string => {
  const externalUrl = route.meta?.externalUrl ?? "";

  if (externalUrl) return resolveExternalUrl(externalUrl);

  const path = route.path ?? "";

  return isHttpUrl(path) ? path : "";
};

// 子路径为外链或绝对路径时原样返回，否则拼到父路径下

const resolvePath = (parentPath: string, path: string): string => {
  if (isHttpUrl(path) || path.startsWith("/")) return path;

  return `${parentPath.replace(/\/$/, "")}/${path}`;
};

// #region 路由解析

// 将子孙路由拍平为 Layout 的直接子路由，路径拼接为绝对路径且不注册外链

const flattenChildren = (routes: AppRoute.RouteVO[], parentPath = ""): RouteRecordRaw[] => {
  const result: RouteRecordRaw[] = [];

  for (const route of routes) {
    // 外链路由不注册到 Vue Router，由菜单直接以 <a> 标签渲染
    if (isHttpUrl(route.path) || route.meta?.externalUrl) continue;

    // 将相对路径拼接为绝对路径，例如 "user" → "/system/user"
    const currentPath = resolvePath(parentPath, route.path);
    const record = { ...route, path: currentPath } as RouteRecordRaw;

    if (record.component) {
      const compStr = record.component.toString();

      if (isLayoutComponent(compStr)) {
        // 中间目录节点（如 /system）不对应任何页面组件，删除 component 即可
        delete record.component;
      } else {
        // 叶子节点：将字符串路径替换为真实的懒加载模块
        record.component = resolveComponent(compStr);
      }
    }

    // 删除 children，Vue Router 将此记录视为叶子路由，不产生额外嵌套层
    delete record.children;
    result.push(record);

    // 递归拍平子路由，追加到同一个一维数组
    if (route.children?.length) {
      result.push(...flattenChildren(route.children, currentPath));
    }
  }

  return result;
};

/**
 * 将动态路由解析为挂 Layout 的一维路由记录，外链不注册到 Vue Router
 */
export const parseDynamicRoutes = (rawRoutes: AppRoute.RouteVO[]): RouteRecordRaw[] =>
  rawRoutes
    .filter((route) => !isHttpUrl(route.path) && !route.meta?.externalUrl) // 过滤外链
    .map((route) => {
      const record = { ...route } as RouteRecordRaw;

      // 顶层目录：挂载真实 Layout 组件，子孙路由全部拍平为直接 children
      if (isLayoutComponent(record.component)) {
        record.component = () => import("@/layout");

        if (route.children?.length) {
          record.children = flattenChildren(route.children, route.path);
        }

        return record;
      }

      // 顶层页面菜单：套 Layout 壳，页面与子孙菜单都挂在壳下
      if (record.component) {
        return {
          path: record.path,
          name: record.path,
          component: () => import("@/layout"),
          meta: { hidden: record.meta?.hidden },
          children: [
            {
              path: "",
              name: record.name,
              component: resolveComponent(record.component.toString()),
              meta: record.meta,
            },
            ...flattenChildren(route.children ?? [], route.path),
          ],
        } as RouteRecordRaw;
      }

      // 兜底：无组件记录原样保留，子孙仍需拍平
      if (route.children?.length) {
        record.children = flattenChildren(route.children, route.path);
      }

      return record;
    });

// #region 菜单生成

// 菜单图标渲染函数，未配置时回退默认图标

const getMenuIcon = (icon?: string) => renderIcon(icon || defaultIcon);

// 生成菜单 label：外链用 <a>，目录用 <span>，叶子用 RouterLink

const generateLabel = (
  fullPath: string,
  name: string,
  title = "???",
  params?: Recordable,
  hasChildren?: boolean,
) => {
  // 外链：新标签页打开
  if (isHttpUrl(fullPath)) {
    return () =>
      renderEllipsis(h("a", { href: fullPath, target: "_blank" }, $t(`route.${name}`, title)));
  }

  // 目录节点：纯文字，点击展开子菜单
  if (hasChildren) {
    return () => renderEllipsis(h("span", {}, $t(`route.${name}`, title)));
  }

  // 叶子节点：RouterLink 跳转
  return () =>
    renderEllipsis(
      h(RouterLink, { to: { path: fullPath, query: params } }, () => $t(`route.${name}`, title)),
    );
};

// 用 NEllipsis 包裹菜单文字，收起时超长省略显示

const renderEllipsis = (node: VNode): VNode => h(NEllipsis, null, { default: () => node });

/**
 * 将单个路由转换为侧边菜单项，超出递归深度、hidden 或无路径叶子节点时跳过
 */
export const processMenu = (route: AppRoute.RouteVO, parentPath = "", depth = 0): MenuOption[] => {
  if (depth > MAX_DEPTH) {
    console.warn(`[Menu]: 菜单层级超过 ${MAX_DEPTH} 层，路径：${route.path}`);

    return [];
  }

  const { meta = {}, children = [], name = "" } = route;
  const { title, icon, params, hidden } = meta;

  // 隐藏节点（如登录页、错误页）不加入菜单
  if (hidden) return [];

  // 外链菜单的 key 用完整地址，点击由 <a> 在新标签页打开
  const currentPath = menuExternalUrl(route) || resolvePath(parentPath, route.path ?? "");

  // 递归构建子菜单项：有子菜单即目录分组，无子菜单即叶子菜单
  const childItems =
    children.length > 0
      ? children.flatMap((child) => processMenu(child, currentPath, depth + 1))
      : [];

  // 无子菜单且路径为空，此节点无意义，跳过
  if (!childItems.length && !currentPath) return [];

  return [
    {
      label: generateLabel(currentPath, String(name), title, params, childItems.length > 0),
      key: currentPath,
      icon: getMenuIcon(icon),
      // 有子菜单时才挂载 children，避免 Naive UI 将其渲染为可展开目录
      ...(childItems.length > 0 && { children: childItems }),
    },
  ];
};

// #region 类型转换

/**
 * 将常量路由转换为 RouteVO，清空 component 字段以便与动态路由合并生成菜单
 */
export const toRouteVO = (route: RouteRecordRaw): AppRoute.RouteVO => ({
  path: route.path,
  name: String(route.name ?? ""),
  meta: route.meta,
  component: undefined,
  children: (route.children ?? []).map(toRouteVO),
});
