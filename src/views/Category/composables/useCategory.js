// 封装分类数据业务相关代码
import {useRoute} from 'vue-router'
import{ getCategoryAPI} from '@/apis/category'
import {ref, onMounted} from 'vue'
import { onBeforeRouteUpdate } from 'vue-router'
export function useCategory(){


const categoryData=ref({})
const route =useRoute()
const getCategory = async (id=route.params.id)=>{
  const res = await getCategoryAPI(id)
  categoryData.value =res.result
}
onMounted(()=>getCategory())

// to 是一个 路由对象（Route Location），代表即将进入的目标路由。
onBeforeRouteUpdate((to)=>{
  getCategory(to.params.id)
})
return{
  categoryData
}

}

