<template>
	<view class="container">
		<uni-nav-bar title="问题详情" left-icon="left" @clickLeft="goBack">
			<template #right>
				<view class="nav-right" @click="handleEdit">
					<uni-icons type="compose" size="20" color="#007AFF"></uni-icons>
				</view>
			</template>
		</uni-nav-bar>
		
		<view v-if="question" class="detail-container">
			<view class="info-section">
				<view v-if="question.companyName" class="info-item">
					<text class="label">关联公司</text>
					<text class="value">{{ question.companyName }}</text>
				</view>
				<view class="info-item">
					<text class="label">问题</text>
					<text class="value question-text">{{ question.question }}</text>
				</view>
				<view v-if="question.answer" class="info-item">
					<text class="label">答案</text>
					<text class="value answer-text">{{ question.answer }}</text>
				</view>
				<view v-if="question.difficulty" class="info-item">
					<text class="label">难度</text>
					<text class="value">
						<uni-tag :text="question.difficulty" :type="getDifficultyType(question.difficulty)" size="small"></uni-tag>
					</text>
				</view>
				<view v-if="question.tags" class="info-item">
					<text class="label">标签</text>
					<view class="value">
						<uni-tag v-for="tag in question.tags.split(',')" :key="tag" :text="tag.trim()" type="primary" size="small" style="margin-right: 8px;"></uni-tag>
					</view>
				</view>
				<view v-if="question.notes" class="info-item">
					<text class="label">备注</text>
					<text class="value">{{ question.notes }}</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { questionStorage, companyStorage } from '@/utils/storage'

const question = ref(null)
const questionId = ref('')

const loadQuestion = () => {
	const pages = getCurrentPages()
	const currentPage = pages[pages.length - 1]
	const options = currentPage.options || {}
	
	if (options.id) {
		questionId.value = options.id
		question.value = questionStorage.getById(options.id)
		if (question.value && question.value.companyId) {
			const company = companyStorage.getById(question.value.companyId)
			if (company) {
				question.value.companyName = company.name
			}
		}
	}
}

const getDifficultyType = (difficulty) => {
	const map = {
		'简单': 'success',
		'中等': 'warning',
		'困难': 'error'
	}
	return map[difficulty] || 'default'
}

const handleEdit = () => {
	uni.navigateTo({
		url: `/pages/question/edit?id=${questionId.value}`
	})
}

const goBack = () => {
	uni.navigateBack()
}

onMounted(() => {
	loadQuestion()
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

.question-text {
	font-size: 16px;
	font-weight: bold;
	color: #333;
}

.answer-text {
	line-height: 1.8;
	color: #666;
	white-space: pre-wrap;
}
</style>


