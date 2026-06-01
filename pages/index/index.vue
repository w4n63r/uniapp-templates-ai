<template>
  <view class="container">
    <view class="header">
      <image class="logo" src="/static/logo.png" mode="aspectFit" />
      <text class="title">Chain Movement</text>
      <text class="subtitle">基于 wot-ui 2.0 的微信小程序</text>
    </view>

    <view class="content">
      <wd-cell-group title="功能演示" border>
        <wd-cell title="Button 按钮" label="基础组件演示" is-link @click="navigateTo('/pages/demo/button')" />
      </wd-cell-group>

      <view class="btn-group">
        <wd-button type="primary" size="large" @click="showToast">显示 Toast</wd-button>
        <wd-button type="success" size="large" @click="showDialog">显示 Dialog</wd-button>
      </view>
    </view>

    <wd-toast></wd-toast>
    <wd-dialog />
  </view>
</template>

<script setup>
import { useToast, useDialog } from '@wot-ui/ui'

const toast = useToast()
const dialog = useDialog()

const navigateTo = (url) => {
  uni.navigateTo({ url })
}

const showToast = () => {
  toast.show('这是一条 Toast 提示')
}

const showDialog = () => {
  dialog.alert('这是一条消息提示')
}
</script>

<style lang="scss" scoped>
.container {
  min-height: 100vh;
  padding: 40rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.header {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 60rpx 0;
}

.logo {
  width: 160rpx;
  height: 160rpx;
  margin-bottom: 30rpx;
}

.title {
  font-size: 48rpx;
  font-weight: bold;
  color: #fff;
  margin-bottom: 16rpx;
}

.subtitle {
  font-size: 28rpx;
  color: rgba(255, 255, 255, 0.8);
}

.content {
  background: #fff;
  border-radius: 24rpx;
  padding: 30rpx;
  margin-top: 40rpx;
}

.btn-group {
  display: flex;
  flex-direction: column;
  gap: 24rpx;
  margin-top: 40rpx;
}
</style>
