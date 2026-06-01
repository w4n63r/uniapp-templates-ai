# Chain Movement

基于 uni-app + wot-ui 2.0 的微信小程序项目

## 技术栈

- **框架**: uni-app (Vue 3)
- **UI组件库**: wot-ui 2.0
- **状态管理**: Pinia
- **样式**: SCSS
- **目标平台**: 微信小程序

## 快速开始

### 安装依赖

```bash
pnpm install
```

### 开发

```bash
# 微信小程序
pnpm dev:mp-weixin

# H5
pnpm dev:h5
```

### 构建

```bash
# 微信小程序
pnpm build:mp-weixin

# H5
pnpm build:h5

# AI 修改后的默认验收
pnpm check
```

## 项目结构

```
chainMovement/
├── .agents/            # AI Skills 配置
│   └── skills/        # 已安装的技能
├── .claude/           # Claude Code 配置
│   └── mcp.json      # MCP Server 配置
├── docs/              # 文档
├── pages/             # 页面
│   ├── index/        # 首页
│   └── demo/         # 演示页
├── stores/            # Pinia 状态管理
├── utils/             # 工具函数
├── static/            # 静态资源
├── App.vue            # 应用入口
├── CLAUDE.md          # Claude Code 规则配置
├── eslint.config.mjs  # ESLint 配置
├── main.js            # 主入口文件
├── pages.json         # 页面配置
├── manifest.json      # 应用配置
├── uni.scss           # 全局样式变量
└── vite.config.js     # Vite 配置
```

## wot-ui 使用

### 组件自动引入

已配置 easycom，可直接使用 wot-ui 组件，无需导入：

```vue
<template>
  <wd-button type="primary">按钮</wd-button>
</template>
```

---

## 📚 wot-ui AI 工具集成

wot-ui 提供了三个强大的 AI 工具支持：**LLMs.txt**、**CLI** 和 **Skills**。

### 1️⃣ LLMs.txt - AI 文档

LLMs.txt 是 wot-ui 为 AI 工具提供的结构化文档文件，让 AI 能够更好地理解和使用 wot-ui 组件。

#### 文档地址

| 文档 | URL | 用途 |
|------|-----|------|
| **LLMs.txt** | https://wot-ui.cn/llms.txt | 组件概览和文档链接 |
| **LLMs-full.txt** | https://wot-ui.cn/llms-full.txt | 完整文档（Props、Events、Slots、CSS 变量） |

#### 在 VSCode + Claude Code 中使用

**方式 1: 直接引用文档 URL**
在 Claude Code 对话中，可以直接告诉它参考 wot-ui 文档：
```
请参考 https://wot-ui.cn/llms.txt 文档，帮我创建一个登录表单
```

**方式 2: 使用 CLI 查询**
在 Claude Code 中运行 CLI 命令获取组件信息：
```bash
pnpm exec wot info Button    # 查看组件详情
pnpm exec wot doc Button     # 查看组件文档
```

**方式 3: 配置 MCP Server（可选）**
在项目根目录创建 `.claude/mcp.json`：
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

---

### 2️⃣ CLI - 命令行工具

`@wot-ui/cli` 是 wot-ui 的命令行工具，提供组件知识查询、项目分析和 MCP Server 功能。

#### 安装

```bash
npm install -g @wot-ui/cli
```

#### 组件知识查询

```bash
# 列出所有组件
pnpm exec wot list

# 查看组件详情（Props、Events、Slots）
pnpm exec wot info Button

# 输出组件 Markdown 文档
pnpm exec wot doc Button

# 查看 Demo 源码
pnpm exec wot demo Button basic

# 查看 CSS 变量及其默认值
pnpm exec wot token Button

# 查看版本更新记录
pnpm exec wot changelog
```

#### 项目分析

```bash
# 检查项目依赖、运行环境与基础集成情况
pnpm exec wot doctor

# 统计 .vue 文件中 <wd-*> 组件的使用情况
pnpm exec wot usage

# 检查未知组件、空按钮等规则问题
pnpm exec wot lint
```

#### MCP Server

**前提条件**：需要先安装项目依赖：
```bash
pnpm install
```

项目已配置 `.claude/mcp.json`，Claude Code 启动时会自动连接 wot-ui MCP Server。

MCP Server 提供的工具：
- `wot_list`: 列出所有组件
- `wot_info`: 查看组件详情
- `wot_doc`: 输出组件文档
- `wot_demo`: 查看 Demo 源码
- `wot_token`: 查看 CSS 变量
- `wot_changelog`: 查看更新日志
- `wot_lint`: 代码检查

#### 通用参数

大多数查询命令支持：
- `--format text|json` — 控制输出格式
- `--version v2` — 指定版本

---

### 3️⃣ Skills - AI 技能

Skills 是扩展 AI Agent 能力的"超能力模板"，帮助 AI 更准确地处理特定领域任务。

#### Skills CLI 命令

```bash
# 搜索技能
npx skills find [关键词]

# 安装技能
npx skills add <package>

# 检查更新
npx skills check

# 更新所有技能
npx skills update
```

#### 项目已安装的 Skills

| 技能名称 | 来源 | 用途 |
|----------|------|------|
| **find-skills** | vercel-labs/skills | 帮助发现和安装新技能 |
| **frontend-design** | anthropics/skills | 创建高质量前端界面设计 |

推荐按需安装的 wot-ui Skills：
- `wot-ui-v2`: wot-ui 组件库开发
- `wot-ui-cli`: wot-ui CLI 工具使用
- `wot-ui-unocss-preset-guide`: UnoCSS 预设配置
- `create-wot-ui-theme`: 主题定制

#### 安装新技能

**方式 1: 使用 find-skills 自动发现**
在 Claude Code 中直接说：
```
帮我找一个处理 React 性能优化的 skill
```

**方式 2: 从 skills.sh 浏览安装**
访问 https://skills.sh/ 查看热门技能排行榜。

**方式 3: 直接安装**
```bash
# 从 GitHub 仓库安装
npx skills add https://github.com/vercel-labs/skills --skill <skill-name>

# 安装 wot-ui 技能
npx skills add wot-ui/open-wot
```

#### 使用示例

**find-skills - 发现新技能**
```
有没有能帮我写测试用例的 skill？
```

**frontend-design - 前端设计**
```
帮我设计一个商品详情页面，要有独特的视觉风格
```

**wot-ui-v2 - 组件开发**
```
帮我创建一个商品卡片组件，使用 wot-ui 的 Card 组件
```

**wot-ui-cli - CLI 工具**
```
如何使用 wot doctor 检查项目问题？
```

**create-wot-ui-theme - 主题定制**
```
帮我定制一个蓝色主题
```

---

## 🧠 Karpathy 编程准则

项目集成了 [Andrej Karpathy](https://github.com/multica-ai/andrej-karpathy-skills) 的 LLM 编程准则（163k stars），帮助 AI 写出更高质量的代码。

### 四大原则

| 原则 | 核心思想 |
|------|----------|
| **先思考再编码** | 明确假设，遇到困惑时停下来提问 |
| **简单优先** | 只写最少代码，不做投机性设计 |
| **精准修改** | 只改必须改的，不顺便"改进"周边代码 |
| **目标驱动执行** | 定义成功标准，用验证循环驱动执行 |

### 使用效果

- ✅ 更少不必要的代码修改
- ✅ 更少因过度复杂导致的重写
- ✅ 澄清问题在实现之前而非错误之后

详细内容请查看 `.claude/rules/karpathy.md` 文件。

---

## 🔧 配置文件说明

| 文件 | 用途 |
|------|------|
| `CLAUDE.md` | Claude Code 主配置，项目上下文和开发规范 |
| `.claude/rules/karpathy.md` | Karpathy 编程准则（独立文件，避免重复） |
| `.claude/mcp.json` | MCP Server 配置，让 Claude Code 直接调用 wot-ui 工具 |
| `.wot-ui.config.js` | wot-ui 配置文件，包含文档 URLs、CLI 命令、Skills 配置 |
| `.agents/skills/` | 项目级 Skills 安装目录 |
| `docs/llms-txt-guide.md` | LLMs.txt 详细使用指南 |

---

## 相关资源

- [wot-ui 官方文档](https://wot-ui.cn)
- [wot-ui LLMs.txt](https://wot-ui.cn/llms.txt)
- [wot-ui LLMs-full.txt](https://wot-ui.cn/llms-full.txt)
- [wot-ui GitHub](https://github.com/wot-ui/wot-ui)
- [Open Wot CLI](https://github.com/wot-ui/open-wot)
- [Skills 生态](https://skills.sh/)
- [vercel-labs/skills](https://github.com/vercel-labs/skills)
- [anthropics/skills](https://github.com/anthropics/skills)
- [uni-app 官方文档](https://uniapp.dcloud.net.cn)

## 许可证

MIT
