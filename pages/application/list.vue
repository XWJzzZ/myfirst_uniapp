<template>
	<view class="container">
		<uni-nav-bar title="投递记录" left-icon="left" @clickLeft="goBack"></uni-nav-bar>
		
		<view class="filter-tabs">
			<view 
				v-for="(tab, index) in tabs" 
				:key="index"
				class="tab-item"
				:class="{ active: currentTab === index }"
				@click="switchTab(index)"
			>
				<text>{{ tab.label }}</text>
				<text class="tab-count">({{ tab.count }})</text>
			</view>
		</view>
		
		<view class="application-list">
			<view v-if="filteredApplications.length === 0" class="empty">
				<text>暂无投递记录</text>
			</view>
			<view v-for="application in filteredApplications" :key="application.id" class="application-item" @click="viewApplication(application.id)">
				<view class="application-info">
					<view class="application-header">
						<text class="company-name">{{ application.companyName }}</text>
						<uni-tag :text="getStatusText(application.status)" :type="getStatusType(application.status)" size="small"></uni-tag>
					</view>
					<view class="application-desc">
						<text v-if="application.position">{{ application.position }}</text>
						<text v-if="application.applyDate" class="date">{{ formatDate(application.applyDate) }}</text>
					</view>
				</view>
				<uni-icons type="right" size="16" color="#999"></uni-icons>
			</view>
		</view>
		
		<view class="fab-container">
			<uni-fab :pattern="fabPattern" :content="fabContent" horizontal="right" vertical="bottom" @trigger="fabClick"></uni-fab>
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { applicationStorage, companyStorage } from '@/utils/storage'

const applications = ref([])
const filteredApplications = ref([])
const currentTab = ref(0)

const tabs = [
	{ label: '全部', status: '', count: 0 },
	{ label: '已投递', status: 'applied', count: 0 },
	{ label: '已面试', status: 'interviewed', count: 0 },
	{ label: '已通过', status: 'passed', count: 0 },
	{ label: '已拒绝', status: 'rejected', count: 0 }
]

const fabPattern = {
	color: '#007AFF',
	backgroundColor: '#fff',
	selectedColor: '#007AFF',
	buttonColor: '#007AFF'
}

const fabContent = [
	{
		text: '添加记录',
		active: false
	}
]

const loadApplications = () => {
	applications.value = applicationStorage.getAll().reverse()
	
	// 添加公司名称
	applications.value = applications.value.map(app => {
		if (app.companyId) {
			const company = companyStorage.getById(app.companyId)
			if (company) {
				app.companyName = company.name
			}
		}
		return app
	})
	
	updateTabCounts()
	filterApplications()
}

const updateTabCounts = () => {
	tabs[0].count = applications.value.length
	tabs[1].count = applications.value.filter(a => a.status === 'applied').length
	tabs[2].count = applications.value.filter(a => a.status === 'interviewed').length
	tabs[3].count = applications.value.filter(a => a.status === 'passed').length
	tabs[4].count = applications.value.filter(a => a.status === 'rejected').length
}

const switchTab = (index) => {
	currentTab.value = index
	filterApplications()
}

const filterApplications = () => {
	const status = tabs[currentTab.value].status
	if (!status) {
		filteredApplications.value = applications.value
	} else {
		filteredApplications.value = applications.value.filter(app => app.status === status)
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
	return `${date.getMonth() + 1}-${date.getDate()}`
}

const viewApplication = (id) => {
	uni.navigateTo({
		url: `/pages/application/detail?id=${id}`
	})
}

const fabClick = (e) => {
	if (e.index === 0) {
		uni.navigateTo({
			url: '/pages/application/edit'
		})
	}
}

const goBack = () => {
	uni.navigateBack()
}

onMounted(() => {
	loadApplications()
})

onShow(() => {
	loadApplications()
})
</script>

<style scoped>
.container {
	min-height: 100vh;
	background-color: #f5f5f5;
}

.filter-tabs {
	display: flex;
	background: #fff;
	padding: 10px;
	margin-bottom: 10px;
}

.tab-item {
	flex: 1;
	text-align: center;
	padding: 10px 5px;
	font-size: 14px;
	color: #666;
	border-bottom: 2px solid transparent;
}

.tab-item.active {
	color: #007AFF;
	border-bottom-color: #007AFF;
}

.tab-count {
	font-size: 12px;
	margin-left: 4px;
}

.application-list {
	padding: 10px;
}

.application-item {
	display: flex;
	align-items: center;
	justify-content: space-between;
	background: #fff;
	border-radius: 12px;
	padding: 20px;
	margin-bottom: 10px;
	box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.application-info {
	flex: 1;
}

.application-header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin-bottom: 10px;
}

.company-name {
	font-size: 18px;
	font-weight: bold;
	color: #333;
}

.application-desc {
	display: flex;
	justify-content: space-between;
	align-items: center;
	font-size: 14px;
	color: #666;
}

.date {
	color: #999;
}

.empty {
	text-align: center;
	padding: 60px 20px;
	color: #999;
	font-size: 14px;
}

.fab-container {
	position: fixed;
	bottom: 20px;
	right: 20px;
}
</style>

