<template>
	<view class="container">
		<uni-nav-bar :title="isEdit ? '编辑公司' : '添加公司'" left-icon="left" @clickLeft="goBack"></uni-nav-bar>
		
		<view class="form-container">
			<uni-forms ref="form" :model="formData" :rules="rules" label-width="100px">
				<uni-forms-item label="公司名称" name="name" required>
					<uni-easyinput v-model="formData.name" placeholder="请输入公司名称" :clearable="true"></uni-easyinput>
				</uni-forms-item>
				
				<uni-forms-item label="职位名称" name="position">
					<uni-easyinput v-model="formData.position" placeholder="请输入职位名称" :clearable="true"></uni-easyinput>
				</uni-forms-item>
				
				<uni-forms-item label="所在城市" name="city">
					<uni-easyinput v-model="formData.city" placeholder="请输入城市" :clearable="true"></uni-easyinput>
				</uni-forms-item>
				
				<uni-forms-item label="公司规模" name="size">
					<uni-easyinput v-model="formData.size" placeholder="如：100-500人" :clearable="true"></uni-easyinput>
				</uni-forms-item>
				
				<uni-forms-item label="薪资范围" name="salary">
					<uni-easyinput v-model="formData.salary" placeholder="如：10k-20k" :clearable="true"></uni-easyinput>
				</uni-forms-item>
				
				<uni-forms-item label="公司地址" name="address">
					<uni-easyinput v-model="formData.address" type="textarea" placeholder="请输入公司地址" :clearable="true"></uni-easyinput>
				</uni-forms-item>
				
				<uni-forms-item label="公司简介" name="description">
					<uni-easyinput v-model="formData.description" type="textarea" placeholder="请输入公司简介" :clearable="true"></uni-easyinput>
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
import { companyStorage } from '@/utils/storage'

const form = ref(null)
const isEdit = ref(false)
const companyId = ref('')

const formData = reactive({
	name: '',
	position: '',
	city: '',
	size: '',
	salary: '',
	address: '',
	description: '',
	notes: ''
})

const rules = {
	name: {
		rules: [
			{ required: true, errorMessage: '请输入公司名称' }
		]
	}
}

const loadCompany = () => {
	const pages = getCurrentPages()
	const currentPage = pages[pages.length - 1]
	const options = currentPage.options || {}
	
	if (options.id) {
		isEdit.value = true
		companyId.value = options.id
		const company = companyStorage.getById(options.id)
		if (company) {
			Object.assign(formData, company)
		}
	}
}

const handleSubmit = async () => {
	try {
		await form.value.validate()
		
		if (isEdit.value) {
			companyStorage.update(companyId.value, formData)
			uni.showToast({
				title: '更新成功',
				icon: 'success'
			})
		} else {
			companyStorage.add(formData)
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
		content: '确定要删除这家公司吗？',
		success: (res) => {
			if (res.confirm) {
				companyStorage.delete(companyId.value)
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
	loadCompany()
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


