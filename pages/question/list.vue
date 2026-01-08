<template>
	<view class="container">
		<uni-nav-bar title="面试问题" left-icon="left" @clickLeft="goBack"></uni-nav-bar>
		
		<view class="search-bar">
			<uni-search-bar v-model="searchText" placeholder="搜索问题" @input="handleSearch"></uni-search-bar>
		</view>
		
		<view v-if="companyId" class="filter-bar">
			<text class="filter-text">筛选：{{ companyName }}</text>
			<text class="filter-clear" @click="clearFilter">清除</text>
		</view>
		
		<view class="question-list">
			<view v-if="filteredQuestions.length === 0" class="empty">
				<text>暂无面试问题</text>
			</view>
			<view v-for="question in filteredQuestions" :key="question.id" class="question-item" @click="viewQuestion(question.id)">
				<view class="question-info">
					<view class="question-title">{{ question.question }}</view>
					<view v-if="question.companyName" class="question-company">
						<uni-tag :text="question.companyName" type="primary" size="small"></uni-tag>
					</view>
					<view v-if="question.answer" class="question-answer-preview">
						{{ question.answer.substring(0, 50) }}{{ question.answer.length > 50 ? '...' : '' }}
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
import { questionStorage, companyStorage } from '@/utils/storage'

const questions = ref([])
const filteredQuestions = ref([])
const searchText = ref('')
const companyId = ref('')
const companyName = ref('')

const fabPattern = {
	color: '#007AFF',
	backgroundColor: '#fff',
	selectedColor: '#007AFF',
	buttonColor: '#007AFF'
}

const fabContent = [
	{
		text: '添加问题',
		active: false
	}
]

const loadQuestions = () => {
	const pages = getCurrentPages()
	const currentPage = pages[pages.length - 1]
	const options = currentPage.options || {}
	
	if (options.companyId) {
		companyId.value = options.companyId
		const company = companyStorage.getById(options.companyId)
		if (company) {
			companyName.value = company.name
		}
		questions.value = questionStorage.getByCompanyId(options.companyId).reverse()
	} else {
		questions.value = questionStorage.getAll().reverse()
	}
	
	// 添加公司名称
	questions.value = questions.value.map(q => {
		if (q.companyId) {
			const company = companyStorage.getById(q.companyId)
			if (company) {
				q.companyName = company.name
			}
		}
		return q
	})
	
	filteredQuestions.value = questions.value
}

const handleSearch = (e) => {
	const keyword = e || searchText.value
	if (!keyword) {
		filteredQuestions.value = questions.value
		return
	}
	filteredQuestions.value = questions.value.filter(question => 
		question.question.toLowerCase().includes(keyword.toLowerCase()) ||
		(question.answer && question.answer.toLowerCase().includes(keyword.toLowerCase()))
	)
}

const clearFilter = () => {
	companyId.value = ''
	companyName.value = ''
	loadQuestions()
}

const viewQuestion = (id) => {
	uni.navigateTo({
		url: `/pages/question/detail?id=${id}`
	})
}

const fabClick = (e) => {
	if (e.index === 0) {
		let url = '/pages/question/edit'
		if (companyId.value) {
			url += `?companyId=${companyId.value}`
		}
		uni.navigateTo({ url })
	}
}

const goBack = () => {
	uni.navigateBack()
}

onMounted(() => {
	loadQuestions()
})

onShow(() => {
	loadQuestions()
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

.filter-bar {
	display: flex;
	justify-content: space-between;
	align-items: center;
	background: #fff;
	padding: 15px 20px;
	margin: 10px;
	border-radius: 8px;
}

.filter-text {
	font-size: 14px;
	color: #666;
}

.filter-clear {
	font-size: 14px;
	color: #007AFF;
}

.question-list {
	padding: 10px;
}

.question-item {
	display: flex;
	align-items: center;
	justify-content: space-between;
	background: #fff;
	border-radius: 12px;
	padding: 20px;
	margin-bottom: 10px;
	box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.question-info {
	flex: 1;
}

.question-title {
	font-size: 16px;
	font-weight: bold;
	color: #333;
	margin-bottom: 10px;
}

.question-company {
	margin-bottom: 10px;
}

.question-answer-preview {
	font-size: 14px;
	color: #999;
	line-height: 1.5;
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

