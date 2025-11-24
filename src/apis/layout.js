import httpInstance from '@/utils/http'

// get请求则可以省略掉
export function getCategoryAPI () {
  return httpInstance({
    url: '/home/category/head'
  })
}
