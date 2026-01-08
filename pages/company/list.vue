<template>
	<view class="container">
		<uni-nav-bar title="公司管理" left-icon="left" @clickLeft="goBack"></uni-nav-bar>
		
		<view class="search-bar">
			<uni-search-bar v-model="searchText" placeholder="搜索公司名称" @input="handleSearch"></uni-search-bar>
		</view>
		
		<view class="company-list">
			<view v-if="filteredCompanies.length === 0" class="empty">
				<text>暂无公司信息</text>
			</view>
			<view v-for="company in filteredCompanies" :key="company.id" class="company-item" @click="viewCompany(company.id)">
				<view class="company-info">
					<view class="company-name">{{ company.name }}</view>
					<view class="company-desc">{{ company.position || '未设置职位' }}</view>
					<view class="company-tags">
						<uni-tag v-if="company.city" :text="company.city" type="primary" size="small"></uni-tag>
						<uni-tag v-if="company.size" :text="company.size" type="success" size="small"></uni-tag>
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
import { ref, onMounted } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { companyStorage } from '@/utils/storage'

const companies = ref([])
const filteredCompanies = ref([])
const searchText = ref('')

const fabPattern = {
	color: '#007AFF',
	backgroundColor: '#fff',
	selectedColor: '#007AFF',
	buttonColor: '#007AFF'
}

const fabContent = [
	{
		text: '添加公司',
		active: false
	}
]

const loadCompanies = () => {
	companies.value = companyStorage.getAll().reverse() // 最新的在前
	filteredCompanies.value = companies.value
}

const handleSearch = (e) => {
	const keyword = e || searchText.value
	if (!keyword) {
		filteredCompanies.value = companies.value
		return
	}
	filteredCompanies.value = companies.value.filter(company => 
		company.name.toLowerCase().includes(keyword.toLowerCase()) ||
		(company.position && company.position.toLowerCase().includes(keyword.toLowerCase()))
	)
}

const viewCompany = (id) => {
	uni.navigateTo({
		url: `/pages/company/detail?id=${id}`
	})
}

const fabClick = (e) => {
	if (e.index === 0) {
		uni.navigateTo({
			url: '/pages/company/edit'
		})
	}
}

const goBack = () => {
	uni.navigateBack()
}

onMounted(() => {
	loadCompanies()
})

onShow(() => {
	loadCompanies()
})
</script>

<style scoped>
.container {
	min-height: 100vh;
	background-color: #f5f5f5;
}

.search-bar {
	background: #fff;
	padding: 10px;
}

.company-list {
	padding: 10px;
}

.company-item {
	display: flex;
	align-items: center;
	justify-content: space-between;
	background: #fff;
	border-radius: 12px;
	padding: 20px;
	margin-bottom: 10px;
	box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.company-info {
	flex: 1;
}

.company-name {
	font-size: 18px;
	font-weight: bold;
	color: #333;
	margin-bottom: 8px;
}

.company-desc {
	font-size: 14px;
	color: #666;
	margin-bottom: 10px;
}

.company-tags {
	display: flex;
	gap: 8px;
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

