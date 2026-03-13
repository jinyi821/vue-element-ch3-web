<!-- 关于我们 -->
<template>
    <!-- 头部组件 -->
    <Head :info="3"></Head>
    <div>
        <!-- 顶部图片 -->
        <img style="width: 100%;height: 100%;" :src="getAssetUrl()" />
    </div>
    <div>
        <div class="sort">
            <el-row>
                <el-col :span="1" v-html="'\u00a0'" />
                <el-col :span="11">
                    <div>
                        <h1 style="color: #409eff; text-align: left;">团队介绍</h1>
                        <h3 style="text-align: left;">
                            我们是专业的科技公司。
                        </h3>
                        <h3 style="text-align: left;">团队优势1。</h3>
                        <h3 style="text-align: left;">团队优势2。</h3>
                        <h3 style="text-align: left;">团队优势3。</h3>
                        <h3 style="text-align: left;">团队优势4。</h3>
                    </div>
                </el-col>
                <el-col :span="2" v-html="'\u00a0'" />
                <el-col :span="8">
                    <img :src="getAssetUrl1()" />
                </el-col>
            </el-row>
        </div>
        <div class="sort_1">
            <h1 style="color: #409eff;">公司发展历程</h1>
            <el-row>
                <el-col :span="2" v-html="'\u00a0'" />
                <el-col :span="5" v-for="item in history" :key="item">
                    <div style="margin-right: 50px;">
                        <img style="width: 100%;height: 100%;" :src="getAssetUrl2(item.url)" alt="" />
                        <h1>{{ item.years }}</h1>
                        <h4>{{ item.introduce }}</h4>
                    </div>
                </el-col>
            </el-row>
        </div>
    </div>
    <!-- 底部组件 -->
    <Bottom></Bottom>
</template>
<script setup>
import Head from './Head.vue'
import Bottom from './Bottom.vue'
import { ref } from 'vue'
// 引入axios
import axios from 'axios'
// 获取图片
const getAssetUrl = () => {
    // 参数一：相对路径
    // 参数二：当前路径url
    return new URL(`../assets/about/about2.jpg`, import.meta.url).href
}
// 获取图片
const getAssetUrl1 = () => {
    return new URL(`../assets/about/about1.jpg`, import.meta.url).href
}
// 查询发展史
const history = ref([{}])
axios({
    url: '/mock/getHistory',
    method: 'get'
}).then((res) => {
    history.value = res.data
})
// 获取图片
const getAssetUrl2 = (image) => {
    return new URL(`../assets/home/${image}`, import.meta.url).href
}
</script>
<style scoped>
.sort {
    padding-top: 30px;
    width: 100%;
    height: 400px;
}

.sort_1 {
    width: 100%;
    height: 400px;
    padding-bottom: 50px;
    padding-top: 30px;
}
</style>