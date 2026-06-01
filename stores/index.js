import { defineStore } from 'pinia'
import { ref } from 'vue'

/**
 * 应用主 Store
 */
export const useAppStore = defineStore('app', () => {
  // 用户信息
  const userInfo = ref(null)

  // 系统信息
  const systemInfo = ref(null)

  // 登录状态
  const isLoggedIn = ref(false)

  // 初始化系统信息
  const initSystemInfo = () => {
    try {
      systemInfo.value = uni.getSystemInfoSync()
    } catch (e) {
      console.error('获取系统信息失败', e)
    }
  }

  // 设置用户信息
  const setUserInfo = (info) => {
    userInfo.value = info
    isLoggedIn.value = !!info
  }

  // 清除用户信息
  const clearUserInfo = () => {
    userInfo.value = null
    isLoggedIn.value = false
  }

  return {
    userInfo,
    systemInfo,
    isLoggedIn,
    initSystemInfo,
    setUserInfo,
    clearUserInfo
  }
})
