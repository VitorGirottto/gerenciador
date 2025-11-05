class StorageService {
  constructor() {
    this.STORAGE_KEY = "tasks"
    this.tasks = []
  }

  async init() {
    await this.loadTasks()
  }

  async loadTasks() {
    try {
      // Tenta usar Capacitor Storage
      if (window.Capacitor && window.Capacitor.Plugins.Storage) {
        const { value } = await window.Capacitor.Plugins.Storage.get({ key: this.STORAGE_KEY })
        this.tasks = value ? JSON.parse(value) : []
      } else {
        // Fallback para localStorage
        const data = localStorage.getItem(this.STORAGE_KEY)
        this.tasks = data ? JSON.parse(data) : []
      }
    } catch (error) {
      console.error("Erro ao carregar tarefas:", error)
      this.tasks = []
    }
    return this.tasks
  }

  async saveTasks() {
    try {
      const data = JSON.stringify(this.tasks)

      if (window.Capacitor && window.Capacitor.Plugins.Storage) {
        await window.Capacitor.Plugins.Storage.set({
          key: this.STORAGE_KEY,
          value: data,
        })
      } else {
        localStorage.setItem(this.STORAGE_KEY, data)
      }
    } catch (error) {
      console.error("Erro ao salvar tarefas:", error)
    }
  }

  getAllTasks() {
    return this.tasks
  }

  getTaskById(id) {
    return this.tasks.find((task) => task.id === id)
  }

  async createTask(taskData) {
    const newTask = {
      id: Date.now().toString(),
      title: taskData.title,
      description: taskData.description || "",
      category: taskData.category || "other",
      priority: taskData.priority || "medium",
      completed: false,
      createdAt: new Date().toISOString(),
    }

    this.tasks.unshift(newTask) // Adiciona no início
    await this.saveTasks()
    return newTask
  }

  async updateTask(id, taskData) {
    const index = this.tasks.findIndex((task) => task.id === id)

    if (index !== -1) {
      this.tasks[index] = {
        ...this.tasks[index],
        ...taskData,
        updatedAt: new Date().toISOString(),
      }
      await this.saveTasks()
      return this.tasks[index]
    }

    return null
  }

  async deleteTask(id) {
    const index = this.tasks.findIndex((task) => task.id === id)

    if (index !== -1) {
      this.tasks.splice(index, 1)
      await this.saveTasks()
      return true
    }

    return false
  }

  async toggleTaskComplete(id) {
    const task = this.getTaskById(id)

    if (task) {
      task.completed = !task.completed
      await this.saveTasks()
      return task
    }

    return null
  }

  filterTasks(category = null, priority = null) {
    return this.tasks.filter((task) => {
      const matchCategory = !category || task.category === category
      const matchPriority = !priority || task.priority === priority
      return matchCategory && matchPriority
    })
  }

  searchTasks(searchText) {
    const query = searchText.toLowerCase().trim()

    if (!query) return this.tasks

    return this.tasks.filter(
      (task) => task.title.toLowerCase().includes(query) || task.description.toLowerCase().includes(query),
    )
  }
}

// Exporta instância única (singleton)
export const storageService = new StorageService()
