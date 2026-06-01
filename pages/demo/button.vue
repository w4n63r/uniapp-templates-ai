<template>
  <view class="demo-page">
    <wd-cell-group title="按钮类型" border>
      <wd-cell title="主要按钮">
        <wd-button type="primary">主要按钮</wd-button>
      </wd-cell>
      <wd-cell title="成功按钮">
        <wd-button type="success">成功按钮</wd-button>
      </wd-cell>
      <wd-cell title="警告按钮">
        <wd-button type="warning">警告按钮</wd-button>
      </wd-cell>
      <wd-cell title="危险按钮">
        <wd-button type="error">危险按钮</wd-button>
      </wd-cell>
    </wd-cell-group>

    <wd-cell-group title="按钮尺寸" border>
      <wd-cell title="大号按钮">
        <wd-button type="primary" size="large">大号按钮</wd-button>
      </wd-cell>
      <wd-cell title="中号按钮">
        <wd-button type="primary" size="medium">中号按钮</wd-button>
      </wd-cell>
      <wd-cell title="小号按钮">
        <wd-button type="primary" size="small">小号按钮</wd-button>
      </wd-cell>
    </wd-cell-group>

    <wd-cell-group title="按钮形状" border>
      <wd-cell title="圆角按钮">
        <wd-button type="primary" round>圆角按钮</wd-button>
      </wd-cell>
      <wd-cell title="方形按钮">
        <wd-button type="primary">方形按钮</wd-button>
      </wd-cell>
    </wd-cell-group>

    <wd-cell-group title="按钮状态" border>
      <wd-cell title="禁用状态">
        <wd-button type="primary" disabled>禁用按钮</wd-button>
      </wd-cell>
      <wd-cell title="加载状态">
        <wd-button type="primary" loading>加载中</wd-button>
      </wd-cell>
    </wd-cell-group>
  </view>
</template>

<script setup>
// 按钮演示页面
</script>

<style lang="scss" scoped>
.demo-page {
  padding: 20rpx;
  background: #f8f8f8;
  min-height: 100vh;
}
</style>
