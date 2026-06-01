# CLAUDE.md - Chain Movement

## 项目概述
基于 uni-app (Vue 3) + wot-ui 2.0 的项目，支持 H5、小程序、App 跨平台。

## 技术栈
- uni-app (Vue 3) + Vite
- UI: wot-ui 2.0（easycom 自动注册，前缀 `wd-`）
- 状态管理: Pinia（setup 语法，**禁用** options 式写法）
- 样式: SCSS
- 主平台: 微信小程序

## 目录结构
```
chainMovement/
├── pages/          # 页面（kebab-case，如 user-detail.vue）
├── components/     # 自定义组件（PascalCase，如 UserCard.vue）
├── stores/         # Pinia Store（按功能命名，如 user.js、cart.js）
├── utils/
│   ├── index.js    # 通用工具
│   └── request.js  # HTTP 封装，使用 get(url, params) / post(url, data)
├── static/         # 静态资源
├── pages.json      # 路由配置
└── uni.scss        # 全局 SCSS 变量（组件内无需 import 直接使用）
```

## 开发命令
```bash
pnpm install
pnpm dev:mp-weixin    # 微信小程序
pnpm build:mp-weixin
pnpm dev:h5
pnpm build:h5
pnpm lint             # ESLint 检查
pnpm check            # lint + H5 构建，作为修改后的默认验收命令
```

---

## uni-app 特有写法（容易写错）

### 页面生命周期
**必须从 `@dcloudio/uni-app` 引入，不是从 `vue`：**
```js
import { onLoad, onShow, onReady, onHide, onUnload } from '@dcloudio/uni-app'

onLoad((options) => { /* 路由参数在这里取，不是 setup 参数 */ })
```

### 组件必须用 `<script setup>`
```vue
<script setup>
const props = defineProps({ title: { type: String, default: '' } })
const emit = defineEmits(['click'])
</script>

<style lang="scss" scoped>
/* 必须加 scoped */
</style>
```

### Pinia Store 固定用 setup 语法
```js
// stores/user.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('user', () => {
  const token = ref('')
  const isLoggedIn = computed(() => !!token.value)
  return { token, isLoggedIn }
})
```

---

## 强制规范

### 样式单位：必须用 `rpx`，禁止 `px`
基于 750px 设计稿，1rpx = 0.5px。
```scss
// ✅ padding: 24rpx;  font-size: 28rpx;
// ❌ padding: 12px;   font-size: 14px;
```
例外：`uni.scss` 中覆盖 uni-app / 第三方组件库内置变量时允许保留 `px`，业务页面和组件仍然优先使用 `rpx`。

### API 请求：统一走 `utils/request.js`
环境变量从 `.env.*` 的 `VITE_APP_BASE_URL` 读取。页面和组件中不要直接调用 `uni.request`，应使用：
```js
import { get, post } from '@/utils/request'
```

### 条件编译：禁止用 userAgent 或 process.env 判断平台
```js
// ✅ 正确
// #ifdef MP-WEIXIN
wx.login()
// #endif

// #ifndef MP-WEIXIN
// 非微信平台
// #endif
```
模板用 `<!-- #ifdef MP-WEIXIN -->`，样式用 `/* #ifdef MP-WEIXIN */`。

### wot-ui：Toast / Dialog 必须在模板显式声明
```vue
<template>
  <!-- 页面内容 -->
  <wd-toast />
  <wd-dialog />
</template>
```
不声明则调用无效，不会报错，容易漏。

---

## wot-ui 组件查询
遇到不确定的组件 API，优先用 CLI 查，不要猜：
```bash
pnpm exec wot info Button       # Props / Events / Slots
pnpm exec wot doc Button        # 完整 Markdown 文档
pnpm exec wot demo Button basic # Demo 源码
```
AI 文档：https://wot-ui.cn/llms.txt（完整版：https://wot-ui.cn/llms-full.txt）

Claude Code MCP 配置位于 `.claude/mcp.json`，使用 `pnpm exec wot mcp`，不要假设本机全局安装了 `wot`。

---

## 行为准则（Karpathy）

复杂任务严格遵守，简单一行改动可酌情。

1. **先问再写** — 有歧义时明确假设并提问，不默默选一种解读
2. **简单优先** — 最少代码解决问题，不做未被要求的抽象
3. **精准修改** — 只动必须动的，不顺手重构/格式化周边代码
4. **目标驱动** — 多步骤任务先列计划，定义可验证的完成标准

来源：[multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills)
