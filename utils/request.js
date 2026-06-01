/**
 * HTTP 请求封装
 */

const BASE_URL = import.meta.env.VITE_APP_BASE_URL || ''

// 请求拦截器
const requestInterceptor = (config) => {
  const token = uni.getStorageSync('token')
  if (token) {
    config.header = {
      ...config.header,
      Authorization: `Bearer ${token}`
    }
  }
  return config
}

// 响应拦截器
const responseInterceptor = (response) => {
  const { statusCode, data } = response

  if (statusCode === 200) {
    return Promise.resolve(data)
  }

  if (statusCode === 401) {
    uni.removeStorageSync('token')
    uni.reLaunch({ url: '/pages/index/index' })
    return Promise.reject(new Error('登录已过期'))
  }

  return Promise.reject(new Error(data?.message || '请求失败'))
}

/**
 * 封装 uni.request
 */
export const request = (options) => {
  const config = {
    url: `${BASE_URL}${options.url}`,
    method: options.method || 'GET',
    data: options.data,
    header: {
      'Content-Type': 'application/json',
      ...options.header
    }
  }

  const interceptedConfig = requestInterceptor(config)

  return new Promise((resolve, reject) => {
    uni.request({
      ...interceptedConfig,
      success: (response) => {
        responseInterceptor(response).then(resolve).catch(reject)
      },
      fail: (error) => {
        reject(error)
      }
    })
  })
}

// 便捷方法
export const get = (url, data, options = {}) => {
  return request({ url, data, method: 'GET', ...options })
}

export const post = (url, data, options = {}) => {
  return request({ url, data, method: 'POST', ...options })
}

export default request
