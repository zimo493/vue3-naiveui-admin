<div align="center">
  <h1>vue3-naiveui-admin</h1>

![Vue](https://img.shields.io/badge/Vue-3.5-42B883?logo=vuedotjs)
![Vite](https://img.shields.io/badge/Vite-8-bd34fe?logo=vite&logoColor=bd34fe)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript)
![UnoCSS](https://img.shields.io/badge/UnoCSS-66-333?logo=unocss)
![NaiveUI](https://img.shields.io/badge/NaiveUI-2-63e2b7)

</div>

## 项目介绍

基于 Vue 3.5 + Vite 8 + TypeScript + Naive UI 2 的企业级后台管理模板，支持 Pinia 状态管理、vue-i18n 国际化、UnoCSS、本地 Mock 与 SSE 实时推送。

- 在线预览：https://admin.youlai.tech/naiveui
- 使用文档：https://www.youlai.tech/docs/naiveui
- 后端接口：与 [youlai-boot](https://gitee.com/youlaiorg/youlai-boot) 等后端共享 RESTful API 规范
- 数据库脚本：[youlai_admin_naiveui.sql](https://www.youlai.tech/docs/sql/youlai_admin_naiveui.sql)

## 核心封装

- 表单与表格：`FormPro`、`TablePro`、`DrawerForm`、`ModalForm`
- 布局与主题：浅色/深色/自动模式、主题色自定义、水印、多级缓存页签、移动端适配
- 实时通道：SSE（`src/hooks/useSse`），不使用 WebSocket

## 目录结构

```text
├─ locales                # 国际化语言包（zhCN / enUS / zhTW）
├─ mock                   # 本地与独立部署 Mock 接口
├─ public                 # 静态资源
├─ src
│  ├─ api                 # 接口定义
│  ├─ assets              # 本地图标与静态资源
│  ├─ components          # 全局自动导入组件（kebab-case 文件）
│  ├─ directives          # 自定义指令（glob 自动注册）
│  ├─ enums               # const enum 协议码与业务码
│  ├─ hooks               # 组合式函数（含 useSse）
│  ├─ layout              # 布局框架与布局内组件
│  ├─ modules             # main.ts 自动注册的全局模块（i18n、指令、静态资源）
│  ├─ plugins             # 应用初始化插件（SSE、版本检测）
│  ├─ router              # 路由实例、静态路由与守卫
│  ├─ store               # Pinia store（models/）
│  ├─ styles              # 全局样式
│  ├─ types               # 全局类型声明（.d.ts）
│  ├─ utils               # 工具方法与 axios 封装
│  └─ views               # 页面（登录 login、个人区 workspace、错误页 internal、首页 index）
├─ types                  # 手工维护的自动导入类型快照（auto-imports.d.ts、components.d.ts）
└─ vite.config.ts         # Vite 配置
```

## 本地启动

要求 Node.js `^22.22.1 || >=24.0.0`、pnpm 10。

```bash
pnpm install
pnpm dev
```

开发服务默认端口 `5173`，默认开启本地 Mock（`VITE_MOCK_ENABLED=true`），Mock 未覆盖的接口按 `.env.development` 的 `VITE_PROXY_TARGET` 转发（默认 `https://www.youlai.tech`）。

常用检查命令：

```bash
pnpm check          # type-check + eslint + prettier --check + stylelint
pnpm type-check     # vue-tsc 类型检查
pnpm build          # 类型检查 + 生产构建
pnpm build:mock     # Mock 模式构建，额外产出独立 mock 服务到 .deploy/mock-server
```

`types/auto-imports.d.ts`、`types/components.d.ts` 为手工维护的快照（`dts: false`）。新增自动导入符号时优先显式 `import`；确需更新快照时临时开启 `dts` 路径生成后改回 `false`。

## 项目部署

使用本地 `deploy.mjs`（已 gitignore，不入库，含服务器信息），执行 `pnpm deploy`。需预先配置 SSH 免密登录，且部署目标 nginx 已配置 `/naiveui` 与 `/naiveui-mock-api` 转发。

脚本执行 `pnpm build:mock` 后同时部署两部分：

- 前端产物 `dist/` 上传到 `TARGET`（演示站为 `/data/nginx/html/naiveui`）
- 独立 Mock 服务 `.deploy/mock-server/` 上传到 `MOCK_TARGET`（默认 `/data/mock/naiveui`），用 Docker 或 pm2 运行

`.env.mock` 的 `VITE_BASE_URL`、`VITE_API_BASE`、`VITE_MOCK_PORT` 必须与部署脚本常量和 nginx 配置一致。手动部署时也可只执行 `pnpm build:mock` 后自行上传上述产物，细节见根仓库 `README.md` §2.2。

## Git 提交规范

使用 Husky + lint-staged + Commitlint 约束提交，格式遵循 `<type>(<scope>): <subject>`（如 `fix(login): 修复验证码刷新失败`）。支持 `pnpm commit` 通过 cz-git 交互生成提交信息。

## 技术支持

| 交流方式 | 联系信息 |
| --- | --- |
| 使用文档 | https://www.youlai.tech/docs/naiveui |
| 在线预览 | https://admin.youlai.tech/naiveui |
| 问题反馈 | [提交 Issue](https://gitee.com/zimo493/vue3-naiveui-admin/issues) |

<table align="center">
  <tr>
    <td align="center">
      <img src="./public/images/qrcode/wechat-official.jpg" height="180" alt="公众号「有来技术」"><br>
      <sub>公众号「有来技术」</sub>
    </td>
    <td>&nbsp;&nbsp;&nbsp;&nbsp;</td>
    <td align="center">
      <img src="./public/images/qrcode/wechat-mp.jpg" height="180" alt="小程序「有来技术」"><br>
      <sub>小程序「有来技术」</sub>
    </td>
    <td>&nbsp;&nbsp;&nbsp;&nbsp;</td>
    <td align="center">
      <img src="./public/images/qrcode/wechat-personal.png" height="180" alt="添加作者微信"><br>
      <sub>添加作者微信</sub>
    </td>
  </tr>
</table>
