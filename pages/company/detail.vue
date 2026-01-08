<template>
	<view class="container">
		<uni-nav-bar title="公司详情" left-icon="left" @clickLeft="goBack">
			<template #right>
				<view class="nav-right" @click="handleEdit">
					<uni-icons type="compose" size="20" color="#007AFF"></uni-icons>
				</view>
			</template>
		</uni-nav-bar>
		
		<view v-if="company" class="detail-container">
			<view class="info-section">
				<view class="info-item">
					<text class="label">公司名称</text>
					<text class="value">{{ company.name }}</text>
				</view>
				<view v-if="company.position" class="info-item">
					<text class="label">职位名称</text>
					<text class="value">{{ company.position }}</text>
				</view>
				<view v-if="company.city" class="info-item">
					<text class="label">所在城市</text>
					<text class="value">{{ company.city }}</text>
				</view>
				<view v-if="company.size" class="info-item">
					<text class="label">公司规模</text>
					<text class="value">{{ company.size }}</text>
				</view>
				<view v-if="company.salary" class="info-item">
					<text class="label">薪资范围</text>
					<text class="value">{{ company.salary }}</text>
				</view>
				<view v-if="company.address" class="info-item">
					<text class="label">公司地址</text>
					<text class="value">{{ company.address }}</text>
				</view>
				<view v-if="company.description" class="info-item">
					<text class="label">公司简介</text>
					<text class="value">{{ company.description }}</text>
				</view>
				<view v-if="company.notes" class="info-item">
					<text class="label">备注</text>
					<text class="value">{{ company.notes }}</text>
				</view>
			</view>
			
			<view class="action-section">
				<button class="action-btn" @click="addApplication">添加投递记录</button>
				<button class="action-btn" @click="viewQuestions">查看面试问题</button>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { companyStorage } from '@/utils/storage'

const company = ref(null)
const companyId = ref('')

const loadCompany = () => {
	const pages = getCurrentPages()
	const currentPage = pages[pages.length - 1]
	const options = currentPage.options || {}
	
	if (options.id) {
		companyId.value = options.id
		company.value = companyStorage.getById(options.id)
	}
}

const handleEdit = () => {
	uni.navigateTo({
		url: `/pages/company/edit?id=${companyId.value}`
	})
}

const addApplication = () => {
	uni.navigateTo({
		url: `/pages/application/edit?companyId=${companyId.value}`
	})
}

const viewQuestions = () => {
	uni.navigateTo({
		url: `/pages/question/list?companyId=${companyId.value}`
	})
}

const goBack = () => {
	uni.navigateBack()
}

onMounted(() => {
	loadCompany()
})
</script>

<style scoped>
.container {
	min-height: 100vh;
	background-color: #f5f5f5;
}

.nav-right {
	padding: 0 15px;
}

.detail-container {
	padding: 20px;
}

.info-section {
	background: #fff;
	border-radius: 12px;
	padding: 20px;
	margin-bottom: 20px;
	box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.info-item {
	display: flex;
	padding: 15px 0;
	border-bottom: 1px solid #f0f0f0;
}

.info-item:last-child {
	border-bottom: none;
}

.label {
	width: 100px;
	font-size: 14px;
	color: #666;
	flex-shrink: 0;
}

.value {
	flex: 1;
	font-size: 14px;
	color: #333;
	word-break: break-all;
}

.action-section {
	display: flex;
	gap: 15px;
}

.action-btn {
	flex: 1;
	height: 44px;
	line-height: 44px;
	background-color: #007AFF;
	color: #fff;
	border-radius: 8px;
	font-size: 16px;
	border: none;
}
</style>


