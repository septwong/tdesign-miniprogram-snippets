# AGENTS.md

本文件为在本仓库内工作的代码代理提供项目约定与维护指引。

## 项目概览

`tdesign-miniprogram-snippets` 是一个 VS Code 扩展，为微信小程序项目中的 TDesign Miniprogram 组件提供代码片段、WXML 自动补全、悬停文档、组件跳转、组件高亮，以及右键创建页面/组件模板的能力。

扩展以 TypeScript 编写，直接通过 `tsc` 编译到 `out/`，没有 webpack/esbuild 打包流程。扩展入口是 `src/extension.ts`，发布入口在 `package.json` 的 `main: ./out/extension.js`。

## 常用命令

| 命令 | 作用 |
| --- | --- |
| `npm install` | 安装依赖 |
| `npm run compile` | 使用 `tsc -p ./` 编译 TypeScript 到 `out/` |
| `npm run watch` | 启动 TypeScript watch 编译，配合 VS Code 扩展调试使用 |
| `npm run lint` | 对 `src/` 执行 ESLint |
| `npm test` | 先执行 `compile` 和 `lint`，再通过 `vscode-test` 运行扩展测试 |
| `npx @vscode/vsce package` | 如需本地打包 VSIX，可用该命令；当前 `package.json` 没有 `package` 脚本 |

VS Code 调试入口在 `.vscode/launch.json` 的 `Run Extension`。它会先运行默认构建任务，也就是 `.vscode/tasks.json` 中的 `npm run watch`。

## 项目结构

- `src/extension.ts`：扩展激活入口，注册 WXML 补全，并根据配置开关启用 hover、命令、跳转、高亮。
- `src/config/`：读取和缓存 `tdesign-miniprogram-snippets.*` 配置，并通过事件通知功能模块更新。
- `src/completionItem/`：WXML 补全实现和 TDesign 组件属性、事件、插槽、外部样式类、CSS 变量数据。
- `src/hover/`：组件标签悬停提示，数据在 `hoverData.ts`。
- `src/jumpComponent/`：在 WXML 中通过定义跳转定位自定义组件或 `tdesign-miniprogram/*` 组件。
- `src/highlightComponent/`：WXML 组件标签高亮。
- `src/commands/`：右键创建小程序页面/组件，默认模板来自 `templates/`。
- `src/utils/`：通用工具，包括文档 selector 转换和自动配置逻辑。
- `src/test/`：扩展测试，目前只有示例测试。
- `snippets/`：VS Code snippet JSON，供 `package.json` 的 `contributes.snippets` 直接引用。
- `syntaxes/`：WXML / WXML-Pug 语言配置与 TextMate 语法。
- `templates/`：创建页面和创建组件命令使用的默认模板。
- `assets/`：README 图片、扩展图标等静态资源。
- `out/`、`.vscode-test/`、`*.vsix`：生成产物，除非任务明确要求，不要手动编辑或纳入普通功能改动。

## 功能入口

扩展激活事件在 `package.json` 中配置为 `onLanguage:wxml-pug` 和 `onLanguage:wxml`。

`activate()` 的主要流程：

1. 读取 `getActiveConfig().documentSelector` 并注册 `WxmlCompletionProvider`。
2. 调用 `configActivate()` 初始化配置监听。
3. 配置变化后进入 `listenFunc()`，按开关启用或停用：
   - `hoverListener()`：组件 hover。
   - `createPageListener()`：创建页面命令。
   - `createComponentListener()`：创建组件命令。
   - `jumpCompListener()`：组件定义跳转。
   - `highlightCompListener()`：组件高亮。
4. 当 `others.disableAutoConfig` 为 `false` 时，调用 `autoConfig()` 自动写入相关文件关联配置。

## 数据维护指南

新增或更新 TDesign 组件时，通常需要同步检查这些位置：

- `snippets/wxml-snippets.json`：WXML 组件 snippet。
- `snippets/json-snippets.json`：`usingComponents` 中的组件引用 snippet。
- `snippets/js-snippets.json`：如组件有 JS API，例如 Dialog、Message 等。
- `src/completionItem/itemData.ts`：组件 props 补全。
- `src/completionItem/itemEventData.ts`：事件补全。
- `src/completionItem/itemSlotData.ts`：插槽补全。
- `src/completionItem/itemClassData.ts`：external classes 补全。
- `src/completionItem/itemCssData.ts`：CSS variables 补全。
- `src/hover/hoverData.ts`：标签 hover 文档链接或说明。
- `README.md` 和 `CHANGELOG.md`：用户可见能力、版本说明或组件覆盖范围变化。

`src/completionItem/readme.md` 中保留了 props、events、slots、external classes、CSS variables 的表格格式示例；从 TDesign 文档搬运数据时优先保持这些字段名一致。

## 配置约定

扩展配置声明在 `package.json` 的 `contributes.configuration`，运行时读取在 `src/config/index.ts`。新增配置时需要同时更新：

1. `package.json` 中的配置声明、默认值和描述。
2. `Config` interface。
3. `config` 默认对象。
4. `getAllConfig()` 中的读取逻辑。
5. 如果配置影响功能注册，确认 `src/extension.ts` 的监听链路会正确启停。

当前配置分组包括：

- `enableHover`
- `enableCreatePage`
- `enableCreateComponent`
- `enableJumpComponent`
- `documentSelector`
- `resolveRoots`
- `createPageSource`
- `createComponentSource`
- `highlightComponent.*`
- `others.*`

## 开发注意事项

- 保持 TypeScript `strict` 通过；`tsconfig.json` 使用 `module: "Node16"`、`target: "ES2022"`，输出目录是 `out/`。
- ESLint 使用 flat config，当前规则多为 warning，但提交前仍应运行 `npm run lint`。
- 不要把 `CLAUDE.md` 中的旧信息当成唯一事实；例如当前版本以 `package.json` 为准，是 `1.1.8`。
- 修改 `package.json` 的 contributed languages、snippets、commands、configuration 时，要确认对应文件路径真实存在。
- 修改创建页面/组件逻辑时，同步检查 `templates/page`、`templates/component` 和右键菜单 `when` 条件。
- `jumpComponentProvider` 会读取当前 `.wxml` 同名 `.json` 以及根目录 `app.json`；涉及路径解析时要用真实小程序目录结构验证。
- `highlightComponent` 依赖装饰器缓存，改动正则、缓存 key 或 dispose 逻辑时留意打开多个 WXML 文件的场景。
- 对 snippet JSON 的改动要保持合法 JSON，注意 VS Code snippet 中 `$`、`\`、引号和占位符的转义。
- 除非用户明确要求，不要编辑生成目录 `out/`、测试缓存 `.vscode-test/` 或已有 VSIX 文件。

## 验证清单

普通代码或数据改动后，至少运行：

```bash
npm run compile
npm run lint
```

如果改动影响扩展激活、VS Code API、跳转、hover、命令或补全行为，再运行：

```bash
npm test
```

需要手动验证的典型路径：

1. 按 `F5` 启动 Extension Development Host。
2. 打开 `.wxml` 文件，输入 `<t-` 检查组件 snippet 和补全。
3. 在 TDesign 组件标签内部输入空格，检查 props、events、slots、external classes、CSS variables 补全。
4. 悬停 `t-button` 等标签，检查 hover 内容和链接。
5. 启用 `enableJumpComponent` 后，在自定义组件标签上执行定义跳转。
6. 启用 `enableCreatePage` / `enableCreateComponent` 后，在资源管理器目录右键验证菜单和模板复制。
7. 启用 `highlightComponent.enableHighlightComponent` 后，检查 WXML 标签高亮、忽略列表和自定义颜色。

## 文档与发布

- 用户文档主要维护在 `README.md`。
- 版本变化记录在 `CHANGELOG.md`。
- `package.json` 的 `version`、`CHANGELOG.md` 和实际 VSIX 文件名应在发布任务中保持一致。
- 如果需要打包发布，先确认编译、lint 和必要的手动验证通过，再使用 VSCE 生成新的 `.vsix`。
