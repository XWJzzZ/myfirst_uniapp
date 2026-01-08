<template>
	<view class="container">
		<uni-nav-bar :title="isEdit ? '编辑记录' : '添加记录'" left-icon="left" @clickLeft="goBack"></uni-nav-bar>
		
		<view class="form-container">
			<uni-forms ref="form" :model="formData" :rules="rules" label-width="100px">
				<uni-forms-item label="关联公司" name="companyId" required>
					<picker mode="selector" :range="companyOptions" range-key="name" :value="companyIndex" @change="onCompanyChange">
						<view class="picker-view">
							{{ formData.companyId ? companyOptions.find(c => c.id === formData.companyId)?.name || '请选择公司' : '请选择公司' }}
						</view>
					</picker>
				</uni-forms-item>
				
				<uni-forms-item label="职位名称" name="position">
					<uni-easyinput v-model="formData.position" placeholder="请输入职位名称" :clearable="true"></uni-easyinput>
				</uni-forms-item>
				
				<uni-forms-item label="投递状态" name="status" required>
					<picker mode="selector" :range="statusOptions" range-key="label" :value="statusIndex" @change="onStatusChange">
						<view class="picker-view">
							{{ formData.status ? statusOptions.find(s => s.value === formData.status)?.label || '请选择状态' : '请选择状态' }}
						</view>
					</picker>
				</uni-forms-item>
				
				<uni-forms-item label="投递日期" name="applyDate">
					<picker mode="date" :value="formData.applyDate" @change="onDateChange">
						<view class="picker-view">
							{{ formData.applyDate || '请选择日期' }}
						</view>
					</picker>
				</uni-forms-item>
				
				<uni-forms-item label="面试日期" name="interviewDate">
					<picker mode="date" :value="formData.interviewDate" @change="onInterviewDateChange">
						<view class="picker-view">
							{{ formData.interviewDate || '请选择日期' }}
						</view>
					</picker>
				</uni-forms-item>
				
				<uni-forms-item label="投递渠道" name="channel">
					<uni-easyinput v-model="formData.channel" placeholder="如：BOSS直聘、拉勾网等" :clearable="true"></uni-easyinput>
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
import { applicationStorage, companyStorage } from '@/utils/storage'

const form = ref(null)
const isEdit = ref(false)
const applicationId = ref('')
const companyOptions = ref([])
const companyIndex = ref(0)
const statusIndex = ref(0)

const formData = reactive({
	companyId: '',
	position: '',
	status: '',
	applyDate: '',
	interviewDate: '',
	channel: '',
	notes: ''
})

const statusOptions = [
	{ label: '已投递', value: 'applied' },
	{ label: '已面试', value: 'interviewed' },
	{ label: '已通过', value: 'passed' },
	{ label: '已拒绝', value: 'rejected' }
]

const rules = {
	companyId: {
		rules: [
			{ required: true, errorMessage: '请选择公司' }
		]
	},
	status: {
		rules: [
			{ required: true, errorMessage: '请选择状态' }
		]
	}
}

const loadCompanies = () => {
	companyOptions.value = companyStorage.getAll()
}

const loadApplication = () => {
	const pages = getCurrentPages()
	const currentPage = pages[pages.length - 1]
	const options = currentPage.options || {}
	
	if (options.companyId) {
		formData.companyId = options.companyId
	}
	
	if (options.id) {
		isEdit.value = true
		applicationId.value = options.id
		const application = applicationStorage.getById(options.id)
		if (application) {
			Object.assign(formData, application)
			const index = companyOptions.value.findIndex(c => c.id === application.companyId)
			if (index !== -1) {
				companyIndex.value = index
			}
			const statusIdx = statusOptions.findIndex(s => s.value === application.status)
			if (statusIdx !== -1) {
				statusIndex.value = statusIdx
			}
		}
	}
}

const onCompanyChange = (e) => {
	const index = e.detail.value
	companyIndex.value = index
	if (companyOptions.value[index]) {
		formData.companyId = companyOptions.value[index].id
		if (!formData.position && companyOptions.value[index].position) {
			formData.position = companyOptions.value[index].position
		}
	}
}

const onStatusChange = (e) => {
	const index = e.detail.value
	statusIndex.value = index
	if (statusOptions[index]) {
		formData.status = statusOptions[index].value
	}
}

const onDateChange = (e) => {
	formData.applyDate = e.detail.value
}

const onInterviewDateChange = (e) => {
	formData.interviewDate = e.detail.value
}

const handleSubmit = async () => {
	try {
		await form.value.validate()
		
		if (isEdit.value) {
			applicationStorage.update(applicationId.value, formData)
			uni.showToast({
				title: '更新成功',
				icon: 'success'
			})
		} else {
			applicationStorage.add(formData)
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
		content: '确定要删除这条记录吗？',
		success: (res) => {
			if (res.confirm) {
				applicationStorage.delete(applicationId.value)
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
	loadApplication()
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


