<template>
	<view class="container">
		<uni-nav-bar title="投递详情" left-icon="left" @clickLeft="goBack">
			<template #right>
				<view class="nav-right" @click="handleEdit">
					<uni-icons type="compose" size="20" color="#007AFF"></uni-icons>
				</view>
			</template>
		</uni-nav-bar>
		
		<view v-if="application" class="detail-container">
			<view class="info-section">
				<view class="info-item">
					<text class="label">关联公司</text>
					<text class="value">{{ application.companyName }}</text>
				</view>
				<view v-if="application.position" class="info-item">
					<text class="label">职位名称</text>
					<text class="value">{{ application.position }}</text>
				</view>
				<view class="info-item">
					<text class="label">投递状态</text>
					<text class="value">
						<uni-tag :text="getStatusText(application.status)" :type="getStatusType(application.status)" size="small"></uni-tag>
					</text>
				</view>
				<view v-if="application.applyDate" class="info-item">
					<text class="label">投递日期</text>
					<text class="value">{{ formatDate(application.applyDate) }}</text>
				</view>
				<view v-if="application.interviewDate" class="info-item">
					<text class="label">面试日期</text>
					<text class="value">{{ formatDate(application.interviewDate) }}</text>
				</view>
				<view v-if="application.channel" class="info-item">
					<text class="label">投递渠道</text>
					<text class="value">{{ application.channel }}</text>
				</view>
				<view v-if="application.notes" class="info-item">
					<text class="label">备注</text>
					<text class="value">{{ application.notes }}</text>
				</view>
			</view>
			
			<view class="action-section">
				<button class="action-btn" @click="viewCompany">查看公司详情</button>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { applicationStorage, companyStorage } from '@/utils/storage'

const application = ref(null)
const applicationId = ref('')

const loadApplication = () => {
	const pages = getCurrentPages()
	const currentPage = pages[pages.length - 1]
	const options = currentPage.options || {}
	
	if (options.id) {
		applicationId.value = options.id
		application.value = applicationStorage.getById(options.id)
		if (application.value && application.value.companyId) {
			const company = companyStorage.getById(application.value.companyId)
			if (company) {
				application.value.companyName = company.name
			}
		}
	}
}

const getStatusText = (status) => {
	const map = {
		'applied': '已投递',
		'interviewed': '已面试',
		'passed': '已通过',
		'rejected': '已拒绝'
	}
	return map[status] || '未知'
}

const getStatusType = (status) => {
	const map = {
		'applied': 'default',
		'interviewed': 'warning',
		'passed': 'success',
		'rejected': 'error'
	}
	return map[status] || 'default'
}

const formatDate = (dateStr) => {
	if (!dateStr) return ''
	const date = new Date(dateStr)
	return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

const handleEdit = () => {
	uni.navigateTo({
		url: `/pages/application/edit?id=${applicationId.value}`
	})
}

const viewCompany = () => {
	if (application.value && application.value.companyId) {
		uni.navigateTo({
			url: `/pages/company/detail?id=${application.value.companyId}`
		})
	}
}

const goBack = () => {
	uni.navigateBack()
}

onMounted(() => {
	loadApplication()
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


