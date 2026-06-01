# wot-ui LLMs.txt 使用指南

## 什么是 LLMs.txt？

LLMs.txt 是 wot-ui 为 AI 工具提供的结构化文档文件，让 AI 编辑器（如 Cursor、Claude、TRAE 等）能够更好地理解和使用 wot-ui 组件库。

## 文档地址

| 文档 | URL | 用途 |
|------|-----|------|
| LLMs.txt | https://wot-ui.cn/llms.txt | 组件概览和文档链接 |
| LLMs-full.txt | https://wot-ui.cn/llms-full.txt | 完整文档（Props、Events、Slots、CSS 变量） |

## 在 Cursor 中配置

### 方法 1：添加到 Docs
1. 打开 Cursor 设置
2. 进入 `Indexing & Docs` 部分
3. 添加 `https://wot-ui.cn/llms.txt` 到文档列表
4. 使用 `@Docs` 引用

### 方法 2：使用 .cursorrules
项目已配置 `.cursorrules` 文件，自动引用 wot-ui 文档。

## 在 TRAE 中配置

1. 打开 TRAE 设置
2. 进入 `文档集` 部分
3. 添加 `https://wot-ui.cn/llms.txt`
4. 使用 `#Docs` 引用

## 使用 CLI 获取离线文档

```bash
# 安装 CLI
npm install -g @wot-ui/cli

# 列出所有组件
pnpm exec wot list

# 查看组件详情（包含 Props、Events、Slots）
pnpm exec wot info Button

# 输出组件 Markdown 文档
pnpm exec wot doc Button

# 查看 Demo 源码
pnpm exec wot demo Button basic

# 查看 CSS 变量
pnpm exec wot token Button

# 启动 MCP Server（供 AI 工具集成）
pnpm exec wot mcp
```

## MCP Server 配置

在支持 MCP 的客户端中配置：

```json
{
  "mcpServers": {
    "wot-ui": {
      "command": "pnpm",
      "args": ["exec", "wot", "mcp"]
    }
  }
}
```

MCP Server 提供的工具：
- `wot_list`: 列出所有组件
- `wot_info`: 查看组件详情
- `wot_doc`: 输出组件文档
- `wot_demo`: 查看 Demo 源码
- `wot_token`: 查看 CSS 变量
- `wot_changelog`: 查看更新日志
- `wot_lint`: 代码检查

## Skills 安装

为 AI 编辑器安装 wot-ui 技能：

```bash
pnpx skills add wot-ui/open-wot
```

安装后可选择以下技能：
- `wot-ui-v2`: 组件库日常开发
- `wot-ui-cli`: CLI 工具使用
- `wot-ui-unocss-preset-guide`: UnoCSS 预设配置
- `create-wot-ui-theme`: 主题定制

## 示例：使用 AI 生成代码

配置完成后，可以在 AI 对话中直接引用 wot-ui 文档：

```
@Docs wot-ui 请帮我创建一个登录表单，包含用户名输入框、密码输入框和登录按钮
```

AI 会根据 LLMs.txt 中的组件文档生成正确的代码。

## 相关资源

- [wot-ui 官方文档](https://wot-ui.cn)
- [wot-ui GitHub](https://github.com/wot-ui/wot-ui)
- [Open Wot CLI](https://github.com/wot-ui/open-wot)
