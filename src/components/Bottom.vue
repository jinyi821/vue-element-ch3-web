<!-- 底部组件 -->
<template>
    <div class="botton">
        <div>
            <div class="d_v" @click="home">首页</div>
            <div class="d_v" @click="core">主营业务</div>		
            <div class="d_v" @click="aboutUs">关于我们</div>
            <div class="d_v" @click="news">企业新闻</div>
            <div class="d_v" @click="connection">联系我们</div>

        </div>
    </div>
    <div class="underline">
        <p></p>
        <p class="p_1">邮箱：357975357@qq.com</p>
        <p class="p_1">微信：codehome6</p>
        <p class="p_1">微信公众号：zhihui8home</p>
    </div>
</template>
<script setup>
// 引入router
import { useRouter } from 'vue-router'
const userRouter = useRouter()
// 跳转到关于我们页面
const aboutUs = () => {
    userRouter.push({
        path: '/aboutUs',
    })
}
// 跳转到首页页面
const home = () => {
    userRouter.push({
        path: '/',
    })
}
// 跳转到核心业务页面
const core = () => {
    userRouter.push({
        path: '/core',
    })
}
// 跳转到新闻动态页面
const news = () => {
    userRouter.push({
        path: '/news',
    })
}
// 跳转到联系我们页面
const connection = () => {
    userRouter.push({
        path: '/connection',
    })
}
</script>
<style scoped>
.botton {
    background-color: rgba(0, 0, 0, 0.747);
    height: 200px;
    line-height: 150px;
    width: 100%;
    position: absolute;
}

.d_v {
    color: white;
    display: inline;
    margin-right: 100px;
    font-size: 20px;
}

.underline {
    width: 80%;
    border-top: 3px solid white;
    position: relative;
    bottom: -120px;
    left: 10%;
    color: white;
}

.p_1 {
    display: inline-block;
    font-size: 15px;
    margin-right: 250px;
}
</style>