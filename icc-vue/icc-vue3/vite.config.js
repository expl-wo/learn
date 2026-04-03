import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  css: {
    loaderOptions: {
      less: {
        lessOptions: {
          // 如果需要自定义主题，可以在这里进行配置
          modifyVars: {
            'primary-color': '#1890ff',
            'link-color': '#1DA57A',
            'border-radius-base': '2px',
          },
          javascriptEnabled: true,
        },
      },
    },
  },
  server: {
    port: 8888, // 开发服务器端口
    open: true, // 启动时自动打开浏览器
    proxy: {
      // 配置跨域代理规则
      '/evo-apigw': {
        target: 'https://172.18.123.155/', // 后端服务地址
        changeOrigin: true, // 是否跨域
        // rewrite: (path) => path.replace(/^\/api/, ''), // 路径重写
        secure: false,      // 不校验https证书
        // ws: true,           // 代理websocket
        // bypass: (req, res, options) => {
        //   // mock数据示例：当请求为GET且路径匹配时返回mock
        //   if (req.method === 'GET' && req.url.includes('/test')) {
        //     return '/mock/data.json'
        //   }
        // }
      }
    },
  },
})

