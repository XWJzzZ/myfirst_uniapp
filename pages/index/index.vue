<template>
	<view class="container">
		<view class="header">
			<text class="title">求职助手</text>
			<text class="subtitle">管理你的求职信息</text>
		</view>
		
		<view class="stats">
			<view class="stat-item" @click="navigateTo('/pages/company/list')">
				<view class="stat-number">{{ companyCount }}</view>
				<view class="stat-label">公司</view>
			</view>
			<view class="stat-item" @click="navigateTo('/pages/question/list')">
				<view class="stat-number">{{ questionCount }}</view>
				<view class="stat-label">面试问题</view>
			</view>
			<view class="stat-item" @click="navigateTo('/pages/application/list')">
				<view class="stat-number">{{ applicationCount }}</view>
				<view class="stat-label">投递记录</view>
			</view>
		</view>
		
		<view class="menu">
			<view class="menu-item" @click="navigateTo('/pages/company/list')">
				<uni-icons type="home" size="24" color="#007AFF"></uni-icons>
				<text class="menu-text">公司管理</text>
				<uni-icons type="right" size="16" color="#999"></uni-icons>
			</view>
			<view class="menu-item" @click="navigateTo('/pages/question/list')">
				<uni-icons type="chatboxes" size="24" color="#007AFF"></uni-icons>
				<text class="menu-text">面试问题</text>
				<uni-icons type="right" size="16" color="#999"></uni-icons>
			</view>
			<view class="menu-item" @click="navigateTo('/pages/application/list')">
				<uni-icons type="paperplane" size="24" color="#007AFF"></uni-icons>
				<text class="menu-text">投递记录</text>
				<uni-icons type="right" size="16" color="#999"></uni-icons>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { companyStorage, questionStorage, applicationStorage } from '@/utils/storage'

const companyCount = ref(0)
const questionCount = ref(0)
const applicationCount = ref(0)

const loadStats = () => {
	companyCount.value = companyStorage.getAll().length
	questionCount.value = questionStorage.getAll().length
	applicationCount.value = applicationStorage.getAll().length
}

const navigateTo = (url) => {
	uni.navigateTo({ url })
}

onMounted(() => {
	loadStats()
})

onShow(() => {
	loadStats()
})
</script>

<style scoped>
.container {
	min-height: 100vh;
	background-color: #f5f5f5;
	padding: 20px;
}

.header {
	text-align: center;
	margin-bottom: 40px;
	padding-top: 40px;
}

.title {
	display: block;
	font-size: 32px;
	font-weight: bold;
	color: #333;
	margin-bottom: 10px;
}

.subtitle {
	display: block;
	font-size: 14px;
	color: #999;
}

.stats {
	display: flex;
	justify-content: space-around;
	margin-bottom: 30px;
}

.stat-item {
	flex: 1;
	background: #fff;
	border-radius: 12px;
	padding: 20px;
	margin: 0 5px;
	text-align: center;
	box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.stat-number {
	font-size: 32px;
	font-weight: bold;
	color: #007AFF;
	margin-bottom: 8px;
}

.stat-label {
	font-size: 14px;
	color: #666;
}

.menu {
	background: #fff;
	border-radius: 12px;
	overflow: hidden;
	box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.menu-item {
	display: flex;
	align-items: center;
	padding: 20px;
	border-bottom: 1px solid #f0f0f0;
}

.menu-item:last-child {
	border-bottom: none;
}

.menu-text {
	flex: 1;
	margin-left: 15px;
	font-size: 16px;
	color: #333;
}
</style>
