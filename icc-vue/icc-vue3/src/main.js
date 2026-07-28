import { createApp } from 'vue'
import Antd from '@yunrui-web/hua-design-vue3';
import App from './App.vue'
import '@yunrui-web/hua-design-vue3/dist/antd.css';
import ajaxReset from './api/ajaxReset';
import router from './router';

const app = createApp(App)
// 全局配置 axios
app.config.globalProperties.$ajaxReset = ajaxReset;
app.use(router)
app.use(Antd).mount('#app');