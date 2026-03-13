import { createApp } from 'vue'
import App from './App.vue'
import './index.css'
// 引入element-plus
import ElementPlus from 'element-plus'
import '../node_modules/element-plus/theme-chalk/index.css'
// 引入mock
import './mock/index.js'
// 引入axios
import axios from './axios/index.js'
// 引入router
import router from './router'
// 引入element-plus图标
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
const app = createApp(App);
app.use(ElementPlus);
app.use(router);
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
  }
app.mount('#app');
// 配置axios的全局引用
app.config.globalProperties.$axios = axios;

