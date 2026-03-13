<!-- 联系我们 -->
<template>
    <!-- 头部组件 -->

    <Head :info="5"></Head>
    <!-- 头部图片 -->
    <div>
        <img style="width: 100%;height: 100%;" :src="getAssetUrl()" />
    </div>
    <!-- 联系我们主体 -->
    <div style="padding-top: 100px; padding-bottom: 100px;">
        <el-row>
            <el-col :span="2" v-html="'\u00a0'" />
            <el-col :span="9">
                <div style="text-align: left;">
                    <h1 style="color: #409eff;">联系我们</h1>
                    <h3>这里的专业人员时刻等待您的咨询！</h3>
                    <div style="display: inline-block;">
                        <h3>QQ：357975357</h3>
                        <h3>微信：codehome6</h3>
                    </div>
                    <div style="display: inline-block; margin-left: 200px;">
                        <h3>地址：北京市海淀区XXXX号</h3>
                    </div>
                </div>
            </el-col>
            <el-col :span="2" v-html="'\u00a0'" />
            <el-col :span="9">
                <img style="width: 100%;height: 100%;" :src="getAssetUrl1()" />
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
    return new URL(`../assets/connection/connection.jpg`, import.meta.url).href
}
const getAssetUrl1 = () => {
    return new URL(`../assets/connection/connection1.jpg`, import.meta.url).href
}
</script>
<style scoped>
.div_1{
    width: 800px;
    height: 500px;
    background-color: aquamarine;
}
</style>