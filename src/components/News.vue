<!-- 企业新闻 -->
<template>
    <!-- 头部组件 -->

    <Head :info="4"></Head>
    <!-- 头部图片 -->
    <div>
        <img style="width: 100%;height: 100%;" :src="getAssetUrl()" />
    </div>
    <!-- 新闻图片列表 -->
    <div>
        <h1 style="color: #409eff;">今日热点新闻</h1>
        <el-row>
            <el-col :span="3" v-html="'\u00a0'" />
            <el-col :span="6" v-for="item in news" :key="item">
                <div style="margin-right: 50px;">
                    <img style="width: 100%;height: 100%;" :src="getAssetUrl2(item.url)" alt="" />
                    <h1>{{ item.years }}</h1>
                    <h4>{{ item.introduce }}</h4>
                </div>
            </el-col>
        </el-row>
    </div>
    <!-- 新闻列表 -->
    <div>
        <el-row>
            <el-col :span="12" v-for="item in newsList" :key="item">
                <div class="dev_1">
                    <h2>{{ item.title }}</h2>
                    <h4>{{ item.author }}</h4>
                    <h3>{{ item.content }}</h3>
                    <h4 style="float: right;">{{ item.time }}</h4>
                </div>
            </el-col>
        </el-row>
    </div>
    <!-- 底部组件 -->
    <Bottom></Bottom>
</template>
<script setup>
import Head from './Head.vue'
import Bottom from './Bottom.vue'
import { ref } from 'vue'
import axios from 'axios'
const getAssetUrl = () => {
    return new URL(`../assets/news/news1.jpg`, import.meta.url).href
}
// 查询新闻图片
const news = ref([{}])
axios({
    url: '/mock/getNews',
    method: 'get'
}).then((res) => {
    news.value = res.data
})
const getAssetUrl2 = (image) => {
    return new URL(`../assets/news/${image}`, import.meta.url).href
}
// 查询新闻列表
const newsList = ref([{}])
axios({
    url: '/mock/getNewsList',
    method: 'get'
}).then((res) => {
    newsList.value = res.data
    console.log(newsList.value)
})
</script>
<style scoped>
.dev_1{
    margin: 0 100px; 
    text-align: left;
}
</style>