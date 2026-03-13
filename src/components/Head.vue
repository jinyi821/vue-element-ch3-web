<!-- 头部组件 -->
<template>
    <div class="head">
        <el-row>
            <el-col :span="1" v-html="'\u00a0'" />
            <el-col :span="4">
                <div>
                    <a style="color: #409eff; font-size: 50px; font-weight: bold;">风云科技</a>
                </div>
            </el-col>
            <el-col :span="4" v-html="'\u00a0'" />
            <el-col :span="8">
                <div v-if="info == '1'" class="d_v" :class="{ class_a: true }" @click="home">首页</div>
                <div v-if="info != '1'" class="d_v" :class="{ class_a: false }" @click="home">首页</div>
                <div v-if="info == '2'" class="d_v" :class="{ class_a: true }" @click="core">主营业务</div>
                <div v-if="info != '2'" class="d_v" :class="{ class_a: false }" @click="core">主营业务</div>				
                <div v-if="info == '3'" class="d_v" :class="{ class_a: true }" @click="aboutUs">关于我们</div>
                <div v-if="info != '3'" class="d_v" :class="{ class_a: false }" @click="aboutUs">关于我们</div>
                <div v-if="info == '4'" class="d_v" :class="{ class_a: true }" @click="news">企业新闻</div>
                <div v-if="info != '4'" class="d_v" :class="{ class_a: false }" @click="news">企业新闻</div>
                <div v-if="info == '5'" class="d_v" :class="{ class_a: true }" @click="connection">联系我们</div>
                <div v-if="info != '5'" class="d_v" :class="{ class_a: false }" @click="connection">联系我们</div>
            </el-col>
            <el-col :span="4">
                <div class="d_v6" @click="dialogVisible = true">
                    <UserFilled style="width: 1em; height: 1em;" />
                    技术咨询
                </div>
            </el-col>
        </el-row>
    </div>
    <!-- 在线咨询弹框 -->
    <el-dialog v-model="dialogVisible" title="免费获取技术咨询" width="30%" style="position: fixed;bottom: -25px;right: 25px;">
        <div style="text-align: left; margin-left: 30px;">
            <el-avatar :icon="UserFilled" />
            <div class="div_1">
                <a>欢迎访问，请问有什么可以帮到您</a>
            </div>
        </div>
        <template #footer>
            <span class="dialog-footer">
                <el-input placeholder="请输入要咨询的问题" style="width: 70%;margin-right: 20px; margin-bottom: 30px;" />
                <el-button type="primary" style="margin-bottom: 30px;">
                    发送
                </el-button>
            </span>
        </template>
    </el-dialog>
</template>
<script setup lang="js">
// 引入router
import { useRouter } from 'vue-router'
import { ref, defineProps } from 'vue'
import { UserFilled } from '@element-plus/icons-vue'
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
// 控制在线咨询页面是否显示（默认关闭）
const dialogVisible = ref(false)
// 获取组件传递的值，并根据传递的值设置字体样式
const props = defineProps({
    info: String
})
const info = ref("")
info.value = props.info
</script>
<style scoped>
.div_1 {
    display: inline-block;
    margin-left: 30px;
    background-color: #409eff;
    color: white;
    padding: 10px;
    border-radius: 10px;
}

.head {
    height: 80px;
    width: 100%;
}

.d_v {
    display: inline;
    line-height: 80px;
    margin-left: 40px;
    font-size: 20px;
    padding-bottom: 25px;
}

.d_v:hover {
    color: #409eff;
    font-weight: bold;
    border-bottom: 2px solid #409eff;
}

.class_a {
    display: inline;
    line-height: 80px;
    margin-left: 40px;
    font-size: 20px;
    padding-bottom: 25px;
    color: #409eff;
    font-weight: bold;
    border-bottom: 2px solid #409eff;
}

.d_v6 {
    margin-top: 15px;
    line-height: 50px;
    margin-left: 60px;
    font-size: 20px;
    background-color: #409eff;
    height: 50px;
    width: 150px;
    color: white;
}

.dialog-footer button:first-child {
    margin-right: 10px;
}
</style>