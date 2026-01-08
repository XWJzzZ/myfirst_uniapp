// 数据存储工具类
const STORAGE_KEYS = {
  COMPANIES: 'companies',
  QUESTIONS: 'questions',
  APPLICATIONS: 'applications'
}

// 公司相关操作
export const companyStorage = {
  // 获取所有公司
  getAll() {
    return uni.getStorageSync(STORAGE_KEYS.COMPANIES) || []
  },
  
  // 添加公司
  add(company) {
    const companies = this.getAll()
    const newCompany = {
      id: Date.now().toString(),
      ...company,
      createTime: new Date().toISOString(),
      updateTime: new Date().toISOString()
    }
    companies.push(newCompany)
    uni.setStorageSync(STORAGE_KEYS.COMPANIES, companies)
    return newCompany
  },
  
  // 更新公司
  update(id, company) {
    const companies = this.getAll()
    const index = companies.findIndex(c => c.id === id)
    if (index !== -1) {
      companies[index] = {
        ...companies[index],
        ...company,
        updateTime: new Date().toISOString()
      }
      uni.setStorageSync(STORAGE_KEYS.COMPANIES, companies)
      return companies[index]
    }
    return null
  },
  
  // 删除公司
  delete(id) {
    const companies = this.getAll()
    const filtered = companies.filter(c => c.id !== id)
    uni.setStorageSync(STORAGE_KEYS.COMPANIES, filtered)
    return true
  },
  
  // 根据ID获取公司
  getById(id) {
    const companies = this.getAll()
    return companies.find(c => c.id === id) || null
  }
}

// 面试问题相关操作
export const questionStorage = {
  // 获取所有问题
  getAll() {
    return uni.getStorageSync(STORAGE_KEYS.QUESTIONS) || []
  },
  
  // 添加问题
  add(question) {
    const questions = this.getAll()
    const newQuestion = {
      id: Date.now().toString(),
      ...question,
      createTime: new Date().toISOString(),
      updateTime: new Date().toISOString()
    }
    questions.push(newQuestion)
    uni.setStorageSync(STORAGE_KEYS.QUESTIONS, questions)
    return newQuestion
  },
  
  // 更新问题
  update(id, question) {
    const questions = this.getAll()
    const index = questions.findIndex(q => q.id === id)
    if (index !== -1) {
      questions[index] = {
        ...questions[index],
        ...question,
        updateTime: new Date().toISOString()
      }
      uni.setStorageSync(STORAGE_KEYS.QUESTIONS, questions)
      return questions[index]
    }
    return null
  },
  
  // 删除问题
  delete(id) {
    const questions = this.getAll()
    const filtered = questions.filter(q => q.id !== id)
    uni.setStorageSync(STORAGE_KEYS.QUESTIONS, filtered)
    return true
  },
  
  // 根据ID获取问题
  getById(id) {
    const questions = this.getAll()
    return questions.find(q => q.id === id) || null
  },
  
  // 根据公司ID获取问题
  getByCompanyId(companyId) {
    const questions = this.getAll()
    return questions.filter(q => q.companyId === companyId)
  }
}

// 投递记录相关操作
export const applicationStorage = {
  // 获取所有投递记录
  getAll() {
    return uni.getStorageSync(STORAGE_KEYS.APPLICATIONS) || []
  },
  
  // 添加投递记录
  add(application) {
    const applications = this.getAll()
    const newApplication = {
      id: Date.now().toString(),
      ...application,
      createTime: new Date().toISOString(),
      updateTime: new Date().toISOString()
    }
    applications.push(newApplication)
    uni.setStorageSync(STORAGE_KEYS.APPLICATIONS, applications)
    return newApplication
  },
  
  // 更新投递记录
  update(id, application) {
    const applications = this.getAll()
    const index = applications.findIndex(a => a.id === id)
    if (index !== -1) {
      applications[index] = {
        ...applications[index],
        ...application,
        updateTime: new Date().toISOString()
      }
      uni.setStorageSync(STORAGE_KEYS.APPLICATIONS, applications)
      return applications[index]
    }
    return null
  },
  
  // 删除投递记录
  delete(id) {
    const applications = this.getAll()
    const filtered = applications.filter(a => a.id !== id)
    uni.setStorageSync(STORAGE_KEYS.APPLICATIONS, filtered)
    return true
  },
  
  // 根据ID获取投递记录
  getById(id) {
    const applications = this.getAll()
    return applications.find(a => a.id === id) || null
  },
  
  // 根据公司ID获取投递记录
  getByCompanyId(companyId) {
    const applications = this.getAll()
    return applications.filter(a => a.companyId === companyId)
  }
}


