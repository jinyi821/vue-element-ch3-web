<!-- 核心业务 -->
<template>
    <!-- 头部组件 -->
    <Head :info="2"></Head>
    <div>
        <img style="width: 100%;height: 50%;" :src="getAssetUrl()" />
    </div>
    <div style="margin-top: 30px;">
        <el-row>
            <el-col :span="24">
                <el-tabs v-model="activeName" class="demo-tabs">
                    <el-tab-pane label="广告设计" name="first">
                        <h1 style="color: #409eff;">广告设计</h1>
                        <el-row>
                            <el-col :span="8" v-for="item in furniture" :key="item">
                                <div style="margin:0 20px;">
                                    <img style="width: 100%;height: 100%;" :src="getAssetUrl2(item.url)" alt="" />
                                    <h1>{{ item.years }}</h1>
                                    <h4>{{ item.introduce }}</h4>
                                </div>
                            </el-col>
                        </el-row>
                    </el-tab-pane>
                    <el-tab-pane label="产品研发" name="second">
                        <h1 style="color: #409eff;">产品研发</h1>
                        <el-row>
                            <el-col :span="6" v-for="item in travel" :key="item">
                                <div style="margin:0 20px;">
                                    <img style="width: 100%;height: 100%;" :src="getAssetUrl3(item.url)" alt="" />
                                    <h1>{{ item.years }}</h1>
                                    <h4>{{ item.introduce }}</h4>
                                </div>
                            </el-col>
                        </el-row>
                    </el-tab-pane>
                </el-tabs>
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
// 引入axios
import axios from 'axios'
const activeName = ref('first')
const getAssetUrl = () => {
    return new URL(`../assets/core/core1.jpg`, import.meta.url).href
}
// 查询广告设计
const furniture = ref([{}])
axios({
    url: '/mock/getFurniture',
    method: 'get'
}).then((res) => {
    furniture.value = res.data
})
const getAssetUrl2 = (image) => {
    return new URL(`../assets/furniture/${image}`, import.meta.url).href
}
// 查询产品研发
const travel = ref([{}])
axios({
    url: '/mock/getTravel',
    method: 'get'
}).then((res) => {
    travel.value = res.data
})
const getAssetUrl3 = (image) => {
    return new URL(`../assets/travel/${image}`, import.meta.url).href
}
</script>
<style>
.demo-tabs>.el-tabs__content {
    padding: 32px;
}

.el-tabs__item.is-active {
    color: var(--el-color-primary);
    font-size: 30px;
}

.el-tabs__item {
    font-size: 30px;
    margin-left: 50px;
}
</style>