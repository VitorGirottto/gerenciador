import { storageService } from "../services/storage.service.js"

class HomePage extends HTMLElement {
  constructor() {
    super()
    this.tasks = []
    this.filteredTasks = []
    this.currentFilters = { category: null, priority: null }
  }

  async connectedCallback() {
    await storageService.init()
    this.tasks = storageService.getAllTasks()
    this.filteredTasks = this.tasks
    this.render()
    this.attachEventListeners()
  }

  render() {
    this.innerHTML = `
      <ion-header>
        <ion-toolbar>
          <ion-title>
            <ion-icon name="checkmark-done-outline" style="vertical-align: middle; margin-right: 8px;"></ion-icon>
            Minhas Tarefas
          </ion-title>
          <ion-buttons slot="end">
            <ion-button class="filter-btn-header">
              <ion-icon slot="icon-only" name="funnel-outline"></ion-icon>
            </ion-button>
          </ion-buttons>
        </ion-toolbar>
        
        <ion-toolbar>
          <ion-searchbar 
            placeholder="Buscar tarefas..." 
            class="search-bar"
            animated="true">
          </ion-searchbar>
        </ion-toolbar>
      </ion-header>
      
      <ion-content>
        <div class="tasks-container">
          ${this.renderTasks()}
        </div>
        
        <ion-fab vertical="bottom" horizontal="end" slot="fixed">
          <ion-fab-button class="add-task-btn">
            <ion-icon name="add"></ion-icon>
          </ion-fab-button>
        </ion-fab>
      </ion-content>
    `
  }

  renderTasks() {
    if (this.filteredTasks.length === 0) {
      return `
        <div class="empty-state">
          <ion-icon name="clipboard-outline"></ion-icon>
          <h2>Nenhuma tarefa encontrada</h2>
          <p>Adicione uma nova tarefa para começar!</p>
        </div>
      `
    }

    return this.filteredTasks.map((task) => `<task-item task='${JSON.stringify(task)}'></task-item>`).join("")
  }

  attachEventListeners() {
    // Botão adicionar tarefa
    this.querySelector(".add-task-btn").addEventListener("click", () => {
      window.location.hash = "/add"
    })

    // Busca de tarefas
    const searchBar = this.querySelector(".search-bar")
    searchBar.addEventListener("ionInput", (e) => {
      const searchText = e.target.value
      this.filteredTasks = storageService.searchTasks(searchText)
      this.updateTasksList()
    })

    // Botão de filtro
    this.querySelector(".filter-btn-header").addEventListener("click", async () => {
      await this.showFilterModal()
    })

    // Event listeners para ações das tarefas
    this.addEventListener("toggle-complete", async (e) => {
      await storageService.toggleTaskComplete(e.detail.id)
      this.tasks = storageService.getAllTasks()
      this.applyFilters()
    })

    this.addEventListener("edit-task", (e) => {
      window.location.hash = `/edit/${e.detail.id}`
    })

    this.addEventListener("delete-task", async (e) => {
      const alert = document.createElement("ion-alert")
      alert.header = "Confirmar exclusão"
      alert.message = "Deseja realmente excluir esta tarefa?"
      alert.buttons = [
        {
          text: "Cancelar",
          role: "cancel",
        },
        {
          text: "Excluir",
          role: "confirm",
          handler: async () => {
            await storageService.deleteTask(e.detail.id)
            this.tasks = storageService.getAllTasks()
            this.applyFilters()
          },
        },
      ]

      document.body.appendChild(alert)
      alert.present()
    })
  }

  async showFilterModal() {
    const modal = document.createElement("ion-modal")
    modal.innerHTML = "<filter-modal></filter-modal>"

    modal.addEventListener("apply-filters", (e) => {
      this.currentFilters = e.detail
      this.applyFilters()
      modal.dismiss()
    })

    modal.addEventListener("close-modal", () => {
      modal.dismiss()
    })

    document.body.appendChild(modal)
    await modal.present()
  }

  applyFilters() {
    const { category, priority } = this.currentFilters
    this.filteredTasks = storageService.filterTasks(category, priority)
    this.updateTasksList()
  }

  updateTasksList() {
    const container = this.querySelector(".tasks-container")
    container.innerHTML = this.renderTasks()
  }
}

customElements.define("page-home", HomePage)
