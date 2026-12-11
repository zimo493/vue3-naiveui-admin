import { defineMock } from "./base";

/*
 * 菜单 mock（内存态）
 * 数据取自 sql/youlai_admin.sql 的 sys_menu（菜单编号与图标用该脚本里的值）
 *  - GET  menus/routes   动态路由（RouteVO 树，供侧边菜单与 router.addRoute 使用）
 *  - GET  menus         菜单表格树（含按钮）
 *  - GET  menus/options 上级菜单下拉（可用 types=C,M 过滤按钮）
 *  - POST/PUT/DELETE    直接作用于内存数据，动态路由实时重算
 */

/** 菜单行（对应 sys_menu 字段） */
interface MenuRow {
  id: string;
  parentId: string;
  name: string;
  /** C=目录 M=菜单 E=外链 B=按钮 */
  type: string;
  routeName: string | null;
  routePath: string;
  component: string | null;
  /** 外链地址（E 型菜单：外部网址或站内路径） */
  externalUrl?: string | null;
  perm: string | null;
  keepAlive: number | null;
  visible: number;
  sort: number;
  icon: string;
  redirect: string | null;
  params: Record<string, string> | null;
}

/** 路由节点（naiveui 的 AppRoute.RouteVO） */
interface RouteVO {
  path: string;
  name?: string;
  component?: string;
  redirect?: string;
  meta?: {
    title?: string;
    icon?: string;
    hidden?: boolean;
    keepAlive?: boolean;
    /** 外链地址（E 型菜单透传，前端据此新标签页打开） */
    externalUrl?: string;
    params?: Record<string, string>;
  };
  children?: RouteVO[];
}

/** 菜单数据（内存态，与 sql/youlai_admin.sql 一致） */
const menuList: MenuRow[] = [
  {
    id: "100",
    parentId: "0",
    name: "系统管理",
    type: "C",
    routeName: null,
    routePath: "/system",
    component: "Layout",
    perm: null,
    keepAlive: 0,
    visible: 1,
    sort: 1,
    icon: "ep:setting",
    redirect: "/system/user",
    params: null,
  },
  {
    id: "300",
    parentId: "0",
    name: "数据大屏",
    type: "E",
    routeName: null,
    routePath: "",
    component: null,
    externalUrl: "/data-screen",
    perm: null,
    keepAlive: 0,
    visible: 1,
    sort: 2,
    icon: "ant-design:dashboard-filled",
    redirect: null,
    params: null,
  },
  {
    id: "600",
    parentId: "0",
    name: "通用组件",
    type: "C",
    routeName: null,
    routePath: "/component",
    component: "Layout",
    perm: null,
    keepAlive: 0,
    visible: 1,
    sort: 4,
    icon: "ep:menu",
    redirect: null,
    params: null,
  },
  {
    id: "900",
    parentId: "0",
    name: "路由示例",
    type: "C",
    routeName: null,
    routePath: "/route-example",
    component: "Layout",
    perm: null,
    keepAlive: 0,
    visible: 1,
    sort: 6,
    icon: "icon-park-outline:router",
    redirect: null,
    params: null,
  },
  {
    id: "110",
    parentId: "100",
    name: "用户管理",
    type: "M",
    routeName: "User",
    routePath: "user",
    component: "system/user/index",
    perm: null,
    keepAlive: 1,
    visible: 1,
    sort: 1,
    icon: "ep:user-filled",
    redirect: null,
    params: null,
  },
  {
    id: "111",
    parentId: "110",
    name: "用户查询",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:user:list",
    keepAlive: 0,
    visible: 1,
    sort: 1,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "112",
    parentId: "110",
    name: "用户新增",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:user:create",
    keepAlive: 0,
    visible: 1,
    sort: 2,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "113",
    parentId: "110",
    name: "用户编辑",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:user:update",
    keepAlive: 0,
    visible: 1,
    sort: 3,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "114",
    parentId: "110",
    name: "用户删除",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:user:delete",
    keepAlive: 0,
    visible: 1,
    sort: 4,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "115",
    parentId: "110",
    name: "重置密码",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:user:reset-password",
    keepAlive: 0,
    visible: 1,
    sort: 5,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "116",
    parentId: "110",
    name: "用户导入",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:user:import",
    keepAlive: 0,
    visible: 1,
    sort: 6,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "117",
    parentId: "110",
    name: "用户导出",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:user:export",
    keepAlive: 0,
    visible: 1,
    sort: 7,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "120",
    parentId: "100",
    name: "角色管理",
    type: "M",
    routeName: "Role",
    routePath: "role",
    component: "system/role/index",
    perm: null,
    keepAlive: 1,
    visible: 1,
    sort: 2,
    icon: "eos-icons:role-binding",
    redirect: null,
    params: null,
  },
  {
    id: "121",
    parentId: "120",
    name: "角色查询",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:role:list",
    keepAlive: 0,
    visible: 1,
    sort: 1,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "122",
    parentId: "120",
    name: "角色新增",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:role:create",
    keepAlive: 0,
    visible: 1,
    sort: 2,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "123",
    parentId: "120",
    name: "角色编辑",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:role:update",
    keepAlive: 0,
    visible: 1,
    sort: 3,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "124",
    parentId: "120",
    name: "角色删除",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:role:delete",
    keepAlive: 0,
    visible: 1,
    sort: 4,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "125",
    parentId: "120",
    name: "数据权限",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:role:assign",
    keepAlive: 0,
    visible: 1,
    sort: 5,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "130",
    parentId: "100",
    name: "菜单管理",
    type: "M",
    routeName: "SysMenu",
    routePath: "menu",
    component: "system/menu/index",
    perm: null,
    keepAlive: 1,
    visible: 1,
    sort: 3,
    icon: "ep:menu",
    redirect: null,
    params: null,
  },
  {
    id: "131",
    parentId: "130",
    name: "菜单查询",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:menu:list",
    keepAlive: 0,
    visible: 1,
    sort: 1,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "132",
    parentId: "130",
    name: "菜单新增",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:menu:create",
    keepAlive: 0,
    visible: 1,
    sort: 2,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "133",
    parentId: "130",
    name: "菜单编辑",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:menu:update",
    keepAlive: 0,
    visible: 1,
    sort: 3,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "134",
    parentId: "130",
    name: "菜单删除",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:menu:delete",
    keepAlive: 0,
    visible: 1,
    sort: 4,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "140",
    parentId: "100",
    name: "部门管理",
    type: "M",
    routeName: "Dept",
    routePath: "dept",
    component: "system/dept/index",
    perm: null,
    keepAlive: 1,
    visible: 1,
    sort: 4,
    icon: "icon-park-solid:network-tree",
    redirect: null,
    params: null,
  },
  {
    id: "141",
    parentId: "140",
    name: "部门查询",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:dept:list",
    keepAlive: 0,
    visible: 1,
    sort: 1,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "142",
    parentId: "140",
    name: "部门新增",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:dept:create",
    keepAlive: 0,
    visible: 1,
    sort: 2,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "143",
    parentId: "140",
    name: "部门编辑",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:dept:update",
    keepAlive: 0,
    visible: 1,
    sort: 3,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "144",
    parentId: "140",
    name: "部门删除",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:dept:delete",
    keepAlive: 0,
    visible: 1,
    sort: 4,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "150",
    parentId: "100",
    name: "字典管理",
    type: "M",
    routeName: "Dict",
    routePath: "dict",
    component: "system/dict/index",
    perm: null,
    keepAlive: 1,
    visible: 1,
    sort: 5,
    icon: "icon-park-outline:book-one",
    redirect: null,
    params: null,
  },
  {
    id: "151",
    parentId: "150",
    name: "字典查询",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:dict:list",
    keepAlive: 0,
    visible: 1,
    sort: 1,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "152",
    parentId: "150",
    name: "字典新增",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:dict:create",
    keepAlive: 0,
    visible: 1,
    sort: 2,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "153",
    parentId: "150",
    name: "字典编辑",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:dict:update",
    keepAlive: 0,
    visible: 1,
    sort: 3,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "154",
    parentId: "150",
    name: "字典删除",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:dict:delete",
    keepAlive: 0,
    visible: 1,
    sort: 4,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "160",
    parentId: "100",
    name: "字典项",
    type: "M",
    routeName: "DictItem",
    routePath: "dict-item",
    component: "system/dict/dict-item",
    perm: null,
    keepAlive: 1,
    visible: 0,
    sort: 6,
    icon: "icon-park-outline:list",
    redirect: null,
    params: null,
  },
  {
    id: "161",
    parentId: "160",
    name: "字典项查询",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:dict-item:list",
    keepAlive: 0,
    visible: 1,
    sort: 1,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "162",
    parentId: "160",
    name: "字典项新增",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:dict-item:create",
    keepAlive: 0,
    visible: 1,
    sort: 2,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "163",
    parentId: "160",
    name: "字典项编辑",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:dict-item:update",
    keepAlive: 0,
    visible: 1,
    sort: 3,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "164",
    parentId: "160",
    name: "字典项删除",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:dict-item:delete",
    keepAlive: 0,
    visible: 1,
    sort: 4,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "170",
    parentId: "100",
    name: "系统日志",
    type: "M",
    routeName: "Log",
    routePath: "log",
    component: "system/log/index",
    perm: null,
    keepAlive: 1,
    visible: 1,
    sort: 7,
    icon: "icon-park-solid:log",
    redirect: null,
    params: null,
  },
  {
    id: "171",
    parentId: "170",
    name: "日志查询",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:log:list",
    keepAlive: 0,
    visible: 1,
    sort: 1,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "180",
    parentId: "100",
    name: "系统配置",
    type: "M",
    routeName: "Config",
    routePath: "config",
    component: "system/config/index",
    perm: null,
    keepAlive: 1,
    visible: 1,
    sort: 8,
    icon: "icon-park-outline:setting-two",
    redirect: null,
    params: null,
  },
  {
    id: "181",
    parentId: "180",
    name: "系统配置查询",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:config:list",
    keepAlive: 1,
    visible: 1,
    sort: 1,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "182",
    parentId: "180",
    name: "系统配置新增",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:config:create",
    keepAlive: 1,
    visible: 1,
    sort: 2,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "183",
    parentId: "180",
    name: "系统配置修改",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:config:update",
    keepAlive: 1,
    visible: 1,
    sort: 3,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "184",
    parentId: "180",
    name: "系统配置删除",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:config:delete",
    keepAlive: 1,
    visible: 1,
    sort: 4,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "185",
    parentId: "180",
    name: "系统配置刷新",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:config:refresh",
    keepAlive: 1,
    visible: 1,
    sort: 5,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "190",
    parentId: "100",
    name: "通知公告",
    type: "M",
    routeName: "Notice",
    routePath: "notice",
    component: "system/notice/index",
    perm: null,
    keepAlive: 0,
    visible: 1,
    sort: 9,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "191",
    parentId: "190",
    name: "通知查询",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:notice:list",
    keepAlive: 0,
    visible: 1,
    sort: 1,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "192",
    parentId: "190",
    name: "通知新增",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:notice:create",
    keepAlive: 0,
    visible: 1,
    sort: 2,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "193",
    parentId: "190",
    name: "通知编辑",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:notice:update",
    keepAlive: 0,
    visible: 1,
    sort: 3,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "194",
    parentId: "190",
    name: "通知删除",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:notice:delete",
    keepAlive: 0,
    visible: 1,
    sort: 4,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "195",
    parentId: "190",
    name: "通知发布",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:notice:publish",
    keepAlive: 1,
    visible: 1,
    sort: 5,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "196",
    parentId: "190",
    name: "通知撤回",
    type: "B",
    routeName: null,
    routePath: "",
    component: null,
    perm: "sys:notice:revoke",
    keepAlive: 1,
    visible: 1,
    sort: 6,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "610",
    parentId: "600",
    name: "Cron表达式生成器",
    type: "M",
    routeName: "Cron",
    routePath: "cron",
    component: "demo/cron",
    perm: null,
    keepAlive: 1,
    visible: 1,
    sort: 1,
    icon: "icon-park-outline:timer",
    redirect: null,
    params: null,
  },
  {
    id: "620",
    parentId: "600",
    name: "富文本编辑器",
    type: "M",
    routeName: "WangEditor",
    routePath: "wang-editor",
    component: "demo/wang-editor",
    perm: null,
    keepAlive: 1,
    visible: 1,
    sort: 2,
    icon: "icon-park-outline:edit",
    redirect: null,
    params: null,
  },
  {
    id: "630",
    parentId: "600",
    name: "图片上传",
    type: "M",
    routeName: "Upload",
    routePath: "upload",
    component: "demo/upload",
    perm: null,
    keepAlive: 1,
    visible: 1,
    sort: 3,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "640",
    parentId: "600",
    name: "图标选择器",
    type: "M",
    routeName: "IconSelector",
    routePath: "icon-selector",
    component: "demo/icon-selector",
    perm: null,
    keepAlive: 1,
    visible: 1,
    sort: 4,
    icon: "ant-design:appstore-outlined",
    redirect: null,
    params: null,
  },
  {
    id: "650",
    parentId: "600",
    name: "字典组件",
    type: "M",
    routeName: "Dictionary",
    routePath: "dict-demo",
    component: "demo/dictionary",
    perm: null,
    keepAlive: 1,
    visible: 1,
    sort: 5,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "660",
    parentId: "600",
    name: "增删改查",
    type: "M",
    routeName: "Crud",
    routePath: "crud",
    component: "demo/crud/index",
    perm: null,
    keepAlive: 1,
    visible: 1,
    sort: 0,
    icon: "",
    redirect: null,
    params: null,
  },
  {
    id: "710",
    parentId: "600",
    name: "Icons",
    type: "M",
    routeName: "Icon",
    routePath: "icon-demo",
    component: "demo/icons",
    perm: null,
    keepAlive: 1,
    visible: 1,
    sort: 6,
    icon: "ep:grid",
    redirect: null,
    params: null,
  },
  {
    id: "810",
    parentId: "0",
    name: "多级菜单",
    type: "C",
    routeName: "Multilevel1",
    routePath: "multi-level",
    component: "Layout",
    perm: null,
    keepAlive: 1,
    visible: 1,
    sort: 5,
    icon: "ant-design:apartment-outlined",
    redirect: null,
    params: null,
  },
  {
    id: "811",
    parentId: "810",
    name: "一级菜单",
    type: "C",
    routeName: "Multilevel2",
    routePath: "level-one",
    component: "Layout",
    perm: null,
    keepAlive: 1,
    visible: 1,
    sort: 1,
    icon: "ant-design:node-index-outlined",
    redirect: null,
    params: null,
  },
  {
    id: "814",
    parentId: "811",
    name: "二级菜单",
    type: "C",
    routeName: "Multilevel3",
    routePath: "level-two",
    component: "Layout",
    perm: null,
    keepAlive: 0,
    visible: 1,
    sort: 1,
    icon: "ant-design:node-expand-outlined",
    redirect: null,
    params: null,
  },
  {
    id: "812",
    parentId: "814",
    name: "三级菜单 A",
    type: "M",
    routeName: "Multilevel31",
    routePath: "level-three-a",
    component: "demo/multi-level/children/children/level3-1",
    perm: null,
    keepAlive: 1,
    visible: 1,
    sort: 1,
    icon: "ant-design:file-outlined",
    redirect: null,
    params: null,
  },
  {
    id: "813",
    parentId: "814",
    name: "三级菜单 B",
    type: "M",
    routeName: "Multilevel32",
    routePath: "level-three-b",
    component: "demo/multi-level/children/children/level3-2",
    perm: null,
    keepAlive: 0,
    visible: 1,
    sort: 2,
    icon: "ant-design:file-text-outlined",
    redirect: null,
    params: null,
  },
  {
    id: "910",
    parentId: "900",
    name: "路由参数",
    type: "M",
    routeName: "RouteParam",
    routePath: "route-param",
    component: "demo/route-param",
    perm: null,
    keepAlive: 1,
    visible: 1,
    sort: 1,
    icon: "icon-park-outline:star",
    redirect: null,
    params: null,
  },
  {
    id: "920",
    parentId: "900",
    name: "页面缓存",
    type: "M",
    routeName: "RouteCache",
    routePath: "cache",
    component: "demo/route-cache",
    perm: null,
    keepAlive: 1,
    visible: 1,
    sort: 2,
    icon: "icon-park-outline:time",
    redirect: null,
    params: null,
  },
  {
    id: "930",
    parentId: "900",
    name: "页面跳转",
    type: "M",
    routeName: "RouteNavigate",
    routePath: "navigate",
    component: "demo/route-navigate/index",
    perm: null,
    keepAlive: 1,
    visible: 1,
    sort: 3,
    icon: "icon-park-outline:edit",
    redirect: null,
    params: null,
  },
  {
    id: "940",
    parentId: "900",
    name: "接口文档（内嵌）",
    type: "M",
    routeName: "Iframe",
    routePath: "iframe",
    component: "demo/api/apifox",
    perm: null,
    keepAlive: 1,
    visible: 1,
    sort: 4,
    icon: "ep:document",
    redirect: null,
    params: null,
  },
  {
    id: "950",
    parentId: "900",
    name: "项目文档（外链）",
    type: "M",
    routeName: "ExternalLink",
    routePath: "https://www.youlai.tech/docs/",
    component: null,
    perm: null,
    keepAlive: 0,
    visible: 1,
    sort: 5,
    icon: "icon-park-outline:book-one",
    redirect: null,
    params: null,
  },
];

/** 新增菜单 id 游标 */
let nextMenuId = 1000;

/**
 * 目录没有 routeName 时的兜底路由名（如 /system -> System）
 */
function toPascalCase(routePath: string): string {
  return routePath
    .split(/[/\-_]/)
    .filter(Boolean)
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join("");
}

/**
 * 按父 id 取子菜单（已按 sort 排序）
 */
const childrenOf = (parentId: string): MenuRow[] =>
  menuList.filter((m) => m.parentId === parentId).sort((a, b) => a.sort - b.sort);

/**
 * 构建路由树（排除按钮；visible=0 标记 hidden）
 */
function buildRoutes(parentId = "0"): RouteVO[] {
  return childrenOf(parentId)
    .filter((m) => m.type !== "B")
    .map((m) => {
      // 外链（E）：不注册内部路由，前端按 externalUrl 新标签页打开
      if (m.type === "E") {
        return {
          path: m.externalUrl ?? "",
          component: undefined,
          meta: {
            title: m.name,
            ...(m.icon ? { icon: m.icon } : {}),
            ...(m.visible === 0 ? { hidden: true } : {}),
            externalUrl: m.externalUrl ?? "",
          },
        };
      }

      const children = buildRoutes(m.id);
      // 顶层菜单必须是绝对路径：vue-router 的 addRoute 不接受 "codegen" 这类相对路径
      // （会抛 Invalid path "codegen" 导致动态路由初始化失败）；子路由保持相对路径，
      // 由前端 flattenChildren 拼接到父路径上
      const rawPath = m.routePath ?? "";
      const path =
        parentId === "0" && rawPath && !rawPath.startsWith("/") ? `/${rawPath}` : rawPath;
      const node: RouteVO = {
        path,
        name: m.routeName || toPascalCase(m.routePath),
        component: m.component ?? undefined,
        meta: {
          title: m.name,
          ...(m.icon ? { icon: m.icon } : {}),
          ...(m.keepAlive === 1 ? { keepAlive: true } : {}),
          ...(m.visible === 0 ? { hidden: true } : {}),
          ...(m.params ? { params: m.params } : {}),
        },
      };

      if (m.redirect) node.redirect = m.redirect;
      if (children.length) node.children = children;

      return node;
    });
}

/**
 * 构建菜单表格树（含按钮）
 */
function buildTableTree(parentId = "0"): Record<string, unknown>[] {
  return childrenOf(parentId).map((m) => {
    const children = buildTableTree(m.id);

    return {
      id: m.id,
      parentId: m.parentId,
      name: m.name,
      type: m.type,
      routeName: m.routeName,
      routePath: m.routePath,
      component: m.component,
      externalUrl: m.externalUrl ?? null,
      perm: m.perm,
      keepAlive: m.keepAlive ?? 0,
      visible: m.visible,
      sort: m.sort,
      icon: m.icon,
      redirect: m.redirect,
      params: m.params ? Object.entries(m.params).map(([key, value]) => ({ key, value })) : [],
      ...(children.length ? { children } : {}),
    };
  });
}

/**
 * 菜单下拉树（n-tree / n-tree-select 需要 children 嵌套，扁平数组会被拍平）
 *  - 不传 types：返回全量树（含按钮），用于「角色 → 分配权限」的权限树
 *  - 传 types（如 "C,M"）：过滤掉按钮等类型，用于「菜单 → 上级菜单」选择器
 */
function buildOptions(types: string[], nodes = buildTableTree()): Record<string, unknown>[] {
  return nodes
    .filter((node) => !types.length || types.includes(String(node.type)))
    .map((node) => {
      const children = buildOptions(types, (node.children as Record<string, unknown>[]) ?? []);

      return {
        value: String(node.id),
        label: String(node.name),
        type: node.type,
        ...(children.length ? { children } : {}),
      };
    });
}

/**
 * 按关键字过滤菜单表格树（命中节点保留祖先链）
 */
function filterTableTree(
  nodes: Record<string, unknown>[],
  lower: string,
): Record<string, unknown>[] {
  return nodes.reduce<Record<string, unknown>[]>((acc, node) => {
    const children = filterTableTree((node.children as Record<string, unknown>[]) ?? [], lower);
    const hit = String(node.name ?? "")
      .toLowerCase()
      .includes(lower);

    if (hit || children.length) acc.push({ ...node, ...(children.length ? { children } : {}) });

    return acc;
  }, []);
}

export default defineMock([
  // 动态路由（naiveui 会带 datasource 参数，这里无需区分）
  {
    url: "menus/routes",
    method: ["GET"],
    body() {
      return { code: "00000", data: buildRoutes(), msg: "一切ok" };
    },
  },

  // 菜单表格树（支持关键字搜索）
  {
    url: "menus",
    method: ["GET"],
    body({ query }) {
      const keywords = String(query?.keywords ?? "")
        .trim()
        .toLowerCase();
      const tree = buildTableTree();

      return {
        code: "00000",
        data: keywords ? filterTableTree(tree, keywords) : tree,
        msg: "一切ok",
      };
    },
  },

  // 上级菜单下拉（types=C,M 时过滤掉按钮）
  {
    url: "menus/options",
    method: ["GET"],
    body({ query }) {
      const raw = query?.types;
      const types = Array.isArray(raw)
        ? raw.map(String)
        : String(raw ?? "")
            .split(",")
            .filter(Boolean);

      return { code: "00000", data: buildOptions(types), msg: "一切ok" };
    },
  },

  // 菜单表单数据
  {
    url: "menus/:id/form",
    method: ["GET"],
    body({ params }) {
      const m = menuList.find((row) => row.id === String(params.id));

      return {
        code: "00000",
        data: m
          ? {
              ...m,
              keepAlive: m.keepAlive ?? 0,
              params: m.params
                ? Object.entries(m.params).map(([key, value]) => ({ key, value }))
                : [],
            }
          : null,
        msg: "一切ok",
      };
    },
  },

  // 新增菜单（写入内存，动态路由实时变化）
  {
    url: "menus",
    method: ["POST"],
    body({ body }) {
      const id = String(nextMenuId++);
      const params =
        Array.isArray(body.params) && body.params.length
          ? Object.fromEntries(
              body.params.map((p: { key: string; value: string }) => [p.key, p.value]),
            )
          : null;

      menuList.push({
        id,
        parentId: String(body.parentId ?? "0"),
        name: body.name ?? "",
        type: body.type ?? "M",
        routeName: body.routeName ?? null,
        routePath: body.routePath ?? "",
        component: body.component ?? null,
        externalUrl: body.externalUrl ?? null,
        perm: body.perm ?? null,
        keepAlive: Number(body.keepAlive ?? 0),
        visible: Number(body.visible ?? 1),
        sort: Number(body.sort ?? 99),
        icon: body.icon ?? "",
        redirect: body.redirect ?? null,
        params,
      });

      return { code: "00000", data: null, msg: "新增" + (body.name ?? "") + "成功" };
    },
  },

  // 修改菜单
  {
    url: "menus/:id",
    method: ["PUT"],
    body({ params, body }) {
      const m = menuList.find((row) => row.id === String(params.id));

      if (m) {
        Object.assign(m, {
          name: body.name ?? m.name,
          type: body.type ?? m.type,
          routeName: body.routeName ?? m.routeName,
          routePath: body.routePath ?? m.routePath,
          component: body.component ?? m.component,
          externalUrl: body.externalUrl ?? m.externalUrl,
          perm: body.perm ?? m.perm,
          keepAlive: Number(body.keepAlive ?? m.keepAlive ?? 0),
          visible: Number(body.visible ?? m.visible),
          sort: Number(body.sort ?? m.sort),
          icon: body.icon ?? m.icon,
          redirect: body.redirect ?? m.redirect,
          params:
            Array.isArray(body.params) && body.params.length
              ? Object.fromEntries(
                  body.params.map((p: { key: string; value: string }) => [p.key, p.value]),
                )
              : m.params,
        });
      }

      return { code: "00000", data: null, msg: "修改" + (body.name ?? params.id) + "成功" };
    },
  },

  // 删除菜单（级联删除子孙）
  {
    url: "menus/:id",
    method: ["DELETE"],
    body({ params }) {
      const ids = String(params.id)
        .split(",")
        .map((s) => s.trim());
      const collect = (id: string): string[] => [
        id,
        ...childrenOf(id).flatMap((c) => collect(c.id)),
      ];
      const all = new Set(ids.flatMap(collect));

      for (let i = menuList.length - 1; i >= 0; i -= 1) {
        if (all.has(menuList[i].id)) menuList.splice(i, 1);
      }

      return { code: "00000", data: null, msg: "删除菜单" + params.id + "成功" };
    },
  },
]);
