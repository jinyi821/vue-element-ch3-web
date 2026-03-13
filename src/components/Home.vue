<!-- 首页 -->
<template>
    <!-- 头部组件 -->
    <Head :info="1" ></Head>
    <!-- 首页轮播图 -->
    <div>
        <div class="carousel_1">
            <el-carousel indicator-position="outside" height="1000px">
                <el-carousel-item v-for="item in picture" :key="item">
                    <img style="width: 100%;height: 100%;" :src="getAssetUrl(item.url)" alt="" />
                </el-carousel-item>
            </el-carousel>
        </div>
        <div class="carousel_2">
            <p style="color: white; font-size: 50px; padding-top: 300px; padding-right: 300px;">欢迎加入我们！</p>
            <p style="color: white; font-size: 70px; padding-right: 130px;">专业的技术团队</p>
        </div>
        <div class="carousel_3">
            <div class="div_1">
                <FolderOpened style="width: 5em; height: 5em;color: white;padding-top: 300px;" />
                <h1 style="color: white;padding-top: 30px;">主营业务</h1>
                <div class="d_v2" @click="core">
                    <a>更多详情</a>
                </div>
            </div>
			<div class="div_1">
			    <DocumentCopy style="width: 5em; height: 5em;color: white;padding-top: 300px;" />
			    <h2 style="color: white;padding-top: 30px;">团队介绍</h2>
			    <div class="d_v2"  @click="aboutUs">
			        <a>更多详情</a>
			    </div>
			</div>
            <div class="div_1">
                <Message style="width: 5em; height: 5em;color: white;padding-top: 300px;" />
                <h1 style="color: white;padding-top: 30px;">企业新闻</h1>
                <div class="d_v2" @click="news">
                    <a>更多详情</a>
                </div>
            </div>
            <div class="div_1">
                <ChatLineSquare style="width: 5em; height: 5em;color: white;padding-top: 300px;" />
                <h1 style="color: white;padding-top: 30px;">联系我们</h1>
                <div class="d_v2" @click="connection">
                    <a>更多详情</a>
                </div>
            </div>
        </div>
    </div>
    <!-- 底部组件 -->
    <Bottom></Bottom>
</template>
<script setup>
// 引用头部组件
import Head from './Head.vue'
// 引用底部组件
import Bottom from './Bottom.vue'
import { ref } from 'vue'
// 引入axios
import axios from 'axios'
// 引入router
import { useRouter } from 'vue-router'
const userRouter = useRouter()
// 查询轮播图
const picture = ref([{}])
axios({
    url: '/mock/get',
    method: 'get'
}).then((res) => {
    picture.value = res.data
})
// 轮播图显示
const getAssetUrl = (image) => {
    // 参数一：相对路径
    // 参数二：当前路径url
    return new URL(`../assets/home/${image}`, import.meta.url).href
}
// 跳转到关于我们
const aboutUs = () => {
    userRouter.push({
        path: '/aboutUs',
    })
}
// 跳转到核心业务
const core = () => {
    userRouter.push({
        path: '/core',
    })
}
// 跳转到新闻动态
const news = () => {
    userRouter.push({
        path: '/news',
    })
}
// 跳转到联系我们
const connection = () => {
    userRouter.push({
        path: '/connection',
    })
}
</script>
<style scoped>
.carousel_1 {
    position: relative;
}

.carousel_2 {
    width: 40%;
    height: 1000px;
    position: absolute;
    top: 140px;
}

.carousel_3 {
    width: 60%;
    height: 1000px;
    background-color: rgba(0, 0, 0, 0.233);
    position: absolute;
    top: 140px;
    left: 40%;
}

.div_1 {
    display: inline-block;
    width: 25%;
    height: 1000px;
}

.div_1:hover {
    background-color: rgba(0, 0, 0, 0.541);
}

.d_v2 {
    margin: 0 auto;
    margin-top: 100px;
    background-color: #409eff;
    height: 50px;
    line-height: 50px;
    width: 150px;
    color: white;
}
</style>
