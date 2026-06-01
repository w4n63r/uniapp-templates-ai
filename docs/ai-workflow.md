# AI 开发工作流

## 默认流程

1. 先阅读 `CLAUDE.md`，再改代码。
2. 新增页面必须同步更新 `pages.json`。
3. API 请求统一通过 `utils/request.js`，不要在页面中直接写 `uni.request`。
4. 不确定 wot-ui 组件 API 时，先运行 `pnpm exec wot info <Component>` 或 `pnpm exec wot doc <Component>`。
5. 修改完成后优先运行 `pnpm check`。

## 常用提示词

```text
请先阅读 CLAUDE.md 和 docs/ai-workflow.md，再实现这个需求。完成后运行 pnpm check，并只总结必要的改动和验证结果。
```

```text
新增一个 uni-app 页面：先规划页面路径和 pages.json 配置，再实现页面。样式使用 rpx，组件优先使用 wot-ui。
```

```text
接入一个接口：不要在页面里直接 uni.request，请扩展 utils/request.js 或新增 api 模块，并说明请求/响应结构。
```
