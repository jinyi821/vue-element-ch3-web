import {createRouter, createWebHistory} from 'vue-router'
const routes = [
    {
        // 首页
        path: '/',
        component: () => import('../components/Home.vue')
    },
    {
        // 关于我们
        path: '/aboutUs',
        component: () => import('../components/AboutUs.vue')
    },
    {
        // 核心业务
        path: '/core',
        component: () => import('../components/Core.vue')
    },
    {
        // 新闻动态
        path: '/news',
        component: () => import('../components/News.vue')
    },
    {
        // 联系我们
        path: '/connection',
        component: () => import('../components/Connection.vue')
    }
];
const router = createRouter({
    history: createWebHistory(), 
    routes
})
export default router
