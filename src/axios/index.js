// 导入axios
import axios from 'axios'
// 创建axios实例
const API = axios.create({
    //请求后端数据的基本地址
    baseURL: '/mock',
    //请求超时时间
    timeout: 2000
})
// 导出axios实例模块
export default API
