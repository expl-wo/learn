# @psi/mcm 微前端实现技术分析

> 文档基于 `@psi/mcm@2.4.0-beta.2` 源码分析整理
> 适用项目：公安行业线微前端（MCM 主中心模块）

## 1. 概述

`@psi/mcm` 是"公安行业线微前端解决方案"，其核心设计是：

- **基于 single-spa 的生命周期模型**（README 明确标注 `Based on single-spa`）
- 内置 **Style Isolation（样式隔离）**
- 自动封装 `vue-cli-service` 的 webpack 配置，业务工程无需关心构建细节

微前端内核并非直接引入 `single-spa` 的 npm 包，而是**沿用其设计思想并深度定制**，针对行业场景（keepAlive 缓存、字典、国际化、QT/客户端嵌入等）做了大量扩展。

## 2. 核心技术栈

| 维度 | 采用技术 |
|------|----------|
| 微前端内核 | single-spa 生命周期编排（bootstrap / mount / unmount / update） |
| 运行时加载 | SystemJS + import-map（共享 vue/vuex/vue-router，远程按需加载） |
| 构建 | webpack 多 entry + library（UMD）模式，每应用独立 bundle |
| 应用发现 | 自动生成的 `apps-registry-list.json` 注册表 |
| 样式隔离 | 内置 Style Isolation（README Feature） |
| 应用框架 | Vue 2.6（每个微应用都是独立的 Vue 实例） |
| 跨应用通信 | `MCM_DISTRIBUTOR` 消息总线（vuex 风格） |

## 3. 应用生命周期编排（single-spa 模型）

每个微应用通过 `tools/mcm-wrapper-vue.js` 暴露标准的微前端生命周期函数，由主框架在路由匹配时按需挂载/卸载：

```js
export default function singleSpaVue(userOpts) {
  const opts = { ...defaultOpts, ...userOpts };
  let mountedInstances = {};
  return {
    bootstrap: bootstrap.bind(null, opts, mountedInstances),
    mount: mount.bind(null, opts, mountedInstances),
    unmount: unmount.bind(null, opts, mountedInstances),
    update: update.bind(null, opts, mountedInstances),
  };
}
```

关键点：
- `mount` 中实现了 `keepAlive` 缓存：通过 `instanceCacheMap` 与 `MCM_CLEAN_CACHE` / `MCM_CANCEL_CACHE` 事件管理实例销毁与复用。
- `mount` 从 `props['MCM_DISTRIBUTOR']` 取出共享 store 并注入到 `appOptions.store`，实现跨应用状态共享。
- 兼容 vue-devtools 多实例调试。

## 4. 运行时模块加载（SystemJS + import-map）

主入口 `template/index.js` 通过 `window.SystemJS` 在**运行时动态加载**共享依赖与微应用，而非编译期打包在一起，避免重复打包 Vue：

```js
const SystemJS = window.SystemJS;
SystemJS.import("vue").then(async ({ default: Vue }) => {
  // 初始化 VueI18n、注册动态组件、读取注册表
  Bootstrap(registryUrl, { PUBLIC_PATH, APP_DIR }, null, null);
});
```

`template/index.ejs` 通过 `<%= MCM_IMPORT_MAP %>` 注入 import-map，把 `vue`、`VueI18n`、`vue-router`、`vuex` 等声明为共享库，实现**依赖共享**与**样式隔离**。

## 5. 构建产物（webpack library 模式）

构建脚本 `scripts/command.js` 为每个微应用生成**独立的 UMD bundle**，并指定 `output.library = 应用名`，实现子应用间解耦、互不干扰：

```js
single_app_config.output.library = app_info.name;
single_app_config.output.publicPath =
  `${mcmConfig["MCM_PUBLIC_PATH"]}${mcmConfig["MCM_DIR_PATH"]}/${...}${app_info.name}/`;
```

支持的能力：
- 多应用批量构建（`--name=a,b,c`）与子系统区分（`--sub-system=face`）。
- 公共组件单独构建（`build:cmpt`），生成 `components/` 与 `cmpt-registry-list.json`。
- 通过 `CopyWebpackPlugin` 将 `@psi/design`、`@psi/dss-tools`、`jquery` 等抽取为共用 `lib` 资源独立引入。

## 6. 应用注册表（Registry 自动生成）

- `MicroAppRegistryPlugin`：构建时自动生成 `apps-registry-list.json`，包含每个应用的 `name` / `code` / `path` 映射。
- 主框架 `Bootstrap` 读取注册表，按路由/菜单动态加载对应的微应用 bundle。
- `CmptRegistryPlugin`：生成 `cmpt-registry-list.json`，支持跨服务动态组件注册（`tools/component.js` 中的 `remoteCmptRegister` 通过 `SystemJS.import` 远程加载）。

## 7. 跨应用通信（消息总线 MCM_DISTRIBUTOR）

主框架在 `window.MCM_DISTRIBUTOR` 上维护一个 vuex 风格的消息总线，各子应用通过 `tools/index.js` 暴露的工具互相访问状态与派发事件：

- `mcmGetStore(appName)` / `mcmHasStore(appName)`：按应用名获取共享 store。
- `mcmEmit(type, payload)`：派发全局事件。
- `mcmStates(appName)` / `mcmMapstate(appName, map)`：读取/映射应用状态（兼容 vuex 的 `mapState`）。
- `mcmPush(to, fn)` / `appNavigate(to, fn)`：应用间路由跳转（支持同系统 tab、浏览器新标签、客户端 QT 跳转等多种行为）。

## 8. 整体架构图

```mermaid
graph TD
    A[index.html + import-map] -->|SystemJS.import vue| B[Bootstrap 主框架]
    B -->|读取| C[apps-registry-list.json]
    C -->|按路由/菜单| D[动态加载微应用 UMD bundle]
    D -->|SystemJS.import| E[微应用 lifecycle]
    E -->|bootstrap/mount| F[Vue 实例 mount 到容器]
    B -->|MCM_DISTRIBUTOR| G[共享 Store / 消息总线]
    E -->|mcmGetStore/mcmEmit| G
    B -->|remoteCmptRegister| H[动态组件 cmpt-registry]

    style B fill:#466ee2,color:#fff
    style G fill:#2e8b57,color:#fff
```

## 9. 总结

`mcm = single-spa 生命周期编排 + SystemJS 模块化加载 + webpack library 打包 + Vue 应用 + 注册表/消息总线治理`。

它是大华公安行业线"主中心模块（MCM）"自研的一套微前端方案，相比社区通用方案，额外提供了：
- keepAlive 级别的微应用实例缓存；
- 字典 / 国际化词条的动态加载；
- 与 QT 客户端（国产化嵌入、外链打开）的深度集成；
- 多子系统（sub-system）构建隔离与统一注册治理。
