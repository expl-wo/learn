import axios from 'axios'
import { message } from '@yunrui-web/hua-design-vue3'

// 创建axios实例
const service = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '', // 根据环境自动配置
  timeout: 10000,
  headers: { 'Content-Type': 'application/json;charset=utf-8' }
})

// 请求队列（用于取消重复请求）
const requestQueue = new Map()
const apigw = 'evo-apigw'
// 请求拦截器
service.interceptors.request.use(
  config => {
    // 1. 添加token（从localStorage获取）
    const token = localStorage.getItem('accessToken')
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`
    }
    config.url = apigw + config.url
    // 2. 防重复提交
    if (config.cancelDuplicate) {
      const controller = new AbortController()
      config.signal = controller.signal
      requestQueue.set(config.url, controller)
    }

    // 3. 显示loading（默认开启）
    if (config.loading !== false) {
      // const loadingInstance = ElLoading.service({ lock: true })
      // config.loadingInstance = loadingInstance
    }

    return config
  },
  error => {
    return Promise.reject(error)
  }
)

// 响应拦截器
service.interceptors.response.use(
  response => {
    console.log('response', response);
    const { config } = response

    // 关闭loading
    if (config.loadingInstance) {
      config.loadingInstance.close()
    }

    // 清除请求队列
    if (config.cancelDuplicate) {
      requestQueue.delete(config.url)
    }
    console.log('response1111', response);
    // 业务错误处理
    if (response.data.code !== 200 && response.data.code !== "0") {
      if (!config.ignoreCode) {
        const errorMsg = response.data.message || '请求失败'
        message.error(errorMsg)

        // 401处理 - 未授权
        if (response.data.code === 401) {
          localStorage.removeItem('token')
          window.location.href = '/login'
          message.warning('登录已过期，请重新登录')
        }
      }
      return Promise.reject(new Error(response.data.errMsg))
    }

    return response.data
  },
  error => {
    // 关闭所有loading
    if (error.config && error.config.loadingInstance) {
      error.config.loadingInstance.close()
    }

    // 取消请求不提示
    if (axios.isCancel(error)) {
      return Promise.reject(new Error('请求已取消'))
    }

    // 网络错误处理
    const errMsg = error.response?.data?.message || '服务异常'
    if (error.message.includes('timeout')) {
      message.error('请求超时，请检查网络')
    } else if (error.message.includes('Network Error')) {
      message.error('网络异常，请检查服务状态')
    } else {
      message.error(errMsg)
    }

    return Promise.reject(error)
  }
)

// 核心导出方法
export default {
  // GET请求
  get(url, params, config = {}) {
    return service({
      url,
      params,
      method: 'GET',
      ...config
    })
  },

  // POST请求
  post(url, data, config = {}) {
    return service({
      url,
      data,
      method: 'POST',
      ...config
    })
  },

  // 取消重复请求
  cancelDuplicate(url) {
    if (requestQueue.has(url)) {
      requestQueue.get(url).abort()
      requestQueue.delete(url)
    }
  }
}