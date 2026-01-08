<template>
	<view class="container">
		<uni-nav-bar :title="isEdit ? '编辑问题' : '添加问题'" left-icon="left" @clickLeft="goBack"></uni-nav-bar>
		
		<view class="form-container">
			<uni-forms ref="form" :model="formData" :rules="rules" label-width="100px">
				<uni-forms-item label="关联公司" name="companyId">
					<picker mode="selector" :range="companyOptions" range-key="name" :value="companyIndex" @change="onCompanyChange">
						<view class="picker-view">
							{{ formData.companyId ? companyOptions.find(c => c.id === formData.companyId)?.name || '请选择公司' : '请选择公司' }}
						</view>
					</picker>
				</uni-forms-item>
				
				<uni-forms-item label="问题" name="question" required>
					<uni-easyinput v-model="formData.question" type="textarea" placeholder="请输入面试问题" :clearable="true"></uni-easyinput>
				</uni-forms-item>
				
				<uni-forms-item label="答案" name="answer">
					<uni-easyinput v-model="formData.answer" type="textarea" placeholder="请输入问题答案或思路" :clearable="true"></uni-easyinput>
				</uni-forms-item>
				
				<uni-forms-item label="难度" name="difficulty">
					<uni-data-checkbox v-model="formData.difficulty" :localdata="difficultyOptions"></uni-data-checkbox>
				</uni-forms-item>
				
				<uni-forms-item label="标签" name="tags">
					<uni-easyinput v-model="formData.tags" placeholder="如：算法、前端、数据库（用逗号分隔）" :clearable="true"></uni-easyinput>
				</uni-forms-item>
				
				<uni-forms-item label="备注" name="notes">
					<uni-easyinput v-model="formData.notes" type="textarea" placeholder="其他备注信息" :clearable="true"></uni-easyinput>
				</uni-forms-item>
			</uni-forms>
			
			<view class="button-group">
				<button class="btn btn-primary" @click="handleSubmit">保存</button>
				<button v-if="isEdit" class="btn btn-danger" @click="handleDelete">删除</button>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { questionStorage, companyStorage } from '@/utils/storage'

const form = ref(null)
const isEdit = ref(false)
const questionId = ref('')
const companyOptions = ref([])
const companyIndex = ref(0)

const formData = reactive({
	companyId: '',
	question: '',
	answer: '',
	difficulty: '',
	tags: '',
	notes: ''
})

const difficultyOptions = [
	{ value: '简单', text: '简单' },
	{ value: '中等', text: '中等' },
	{ value: '困难', text: '困难' }
]

const rules = {
	question: {
		rules: [
			{ required: true, errorMessage: '请输入问题' }
		]
	}
}

const loadCompanies = () => {
	companyOptions.value = companyStorage.getAll()
}

const loadQuestion = () => {
	const pages = getCurrentPages()
	const currentPage = pages[pages.length - 1]
	const options = currentPage.options || {}
	
	if (options.companyId) {
		formData.companyId = options.companyId
	}
	
	if (options.id) {
		isEdit.value = true
		questionId.value = options.id
		const question = questionStorage.getById(options.id)
		if (question) {
			Object.assign(formData, question)
			const index = companyOptions.value.findIndex(c => c.id === question.companyId)
			if (index !== -1) {
				companyIndex.value = index
			}
		}
	}
}

const onCompanyChange = (e) => {
	const index = e.detail.value
	companyIndex.value = index
	if (companyOptions.value[index]) {
		formData.companyId = companyOptions.value[index].id
	}
}

const handleSubmit = async () => {
	try {
		await form.value.validate()
		
		if (isEdit.value) {
			questionStorage.update(questionId.value, formData)
			uni.showToast({
				title: '更新成功',
				icon: 'success'
			})
		} else {
			questionStorage.add(formData)
			uni.showToast({
				title: '添加成功',
				icon: 'success'
			})
		}
		
		setTimeout(() => {
			uni.navigateBack()
		}, 1500)
	} catch (e) {
		console.error('验证失败', e)
	}
}

const handleDelete = () => {
	uni.showModal({
		title: '确认删除',
		content: '确定要删除这个问题吗？',
		success: (res) => {
			if (res.confirm) {
				questionStorage.delete(questionId.value)
				uni.showToast({
					title: '删除成功',
					icon: 'success'
				})
				setTimeout(() => {
					uni.navigateBack()
				}, 1500)
			}
		}
	})
}

const goBack = () => {
	uni.navigateBack()
}

onMounted(() => {
	loadCompanies()
	loadQuestion()
})
</script>

<style scoped>
.container {
	min-height: 100vh;
	background-color: #f5f5f5;
}

.form-container {
	padding: 20px;
	background: #fff;
	margin: 10px;
	border-radius: 12px;
	box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.picker-view {
	padding: 10px 0;
	font-size: 14px;
	color: #333;
}

.button-group {
	margin-top: 30px;
	display: flex;
	gap: 15px;
}

.btn {
	flex: 1;
	height: 44px;
	line-height: 44px;
	border-radius: 8px;
	font-size: 16px;
	border: none;
}

.btn-primary {
	background-color: #007AFF;
	color: #fff;
}

.btn-danger {
	background-color: #ff3b30;
	color: #fff;
}
</style>


