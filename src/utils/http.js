import axios from 'axios'
import { ElMessage } from 'element-plus'
import 'element-plus/theme-chalk/el-message.css'
import { useUserStore} from '@/stores/userStore'
import router from '@/router'


// 创建axios实例
const httpInstance = axios.create({
  baseURL: 'http://pcapi-xiaotuxian-front-devtest.itheima.net',
  timeout: 5000
})




//拦截器

// axios请求拦截器
httpInstance.interceptors.request.use(config => {
  const useStore =useUserStore()
  const token =useStore.userInfo.token
  if(token){
    config.headers.Authorization =`Bearer ${token}`
  }
  return config
}, e => Promise.reject(e))

// axios响应式拦截器
httpInstance.interceptors.response.use(res => res.data, e => {
  const userStore =useUserStore()
  // 统一错误提示
  ElMessage({
    type:'warning',
    message:e.response.data.message
  })

// 401token失效处理
// 1.清除用户信息
if(e.response.status===401){
  userStore.clearUserInfo()
  // 2.跳转到登录页
  router.push('/login')
}

  return Promise.reject(e)
})


export default httpInstance
