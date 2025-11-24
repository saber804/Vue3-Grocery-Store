import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

import App from './App.vue'
import router from './router'
// 引入初始化样式文件
import '@/styles/common.scss'

const app = createApp(App)

// 引入全局组件插件
import{componentPlugin}from '@/components'


const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

app.use(createPinia())
app.use(router)
app.use(ElementPlus)

app.use(pinia)
app.mount('#app')

// 引入懒加载指令并注册
import { lazyPlugin }from '@/directives/index'
app.use(lazyPlugin)
app.use(componentPlugin)
