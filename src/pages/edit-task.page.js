import { storageService } from "../services/storage.service.js"

class EditTaskPage extends HTMLElement {
  constructor() {
    super()
    this.task = null
    this.taskId = null
  }

  async connectedCallback() {
    // Extrai ID da URL
    const hash = window.location.hash
    this.taskId = hash.split("/").pop()

    await storageService.init()
    this.task = storageService.getTaskById(this.taskId)

    if (!this.task) {
      window.location.hash = "/"
      return
    }

    this.render()
    this.attachEventListeners()
  }

  render() {
    this.innerHTML = `
      <ion-header>
        <ion-toolbar>
          <ion-buttons slot="start">
            <ion-button class="back-btn">
              <ion-icon slot="icon-only" name="arrow-back"></ion-icon>
            </ion-button>
          </ion-buttons>
          <ion-title>Editar Tarefa</ion-title>
        </ion-toolbar>
      </ion-header>
      
      <ion-content class="ion-padding">
        <form class="task-form">
          <div style="margin-bottom: 20px;">
            <label style="display: block; color: #00BFFF; margin-bottom: 8px; font-weight: 600;">
              <ion-icon name="text-outline" style="vertical-align: middle; margin-right: 4px;"></ion-icon>
              Título *
            </label>
            <ion-input 
              type="text" 
              placeholder="Digite o título da tarefa" 
              name="title"
              value="${this.task.title}"
              required>
            </ion-input>
          </div>
          
          <div style="margin-bottom: 20px;">
            <label style="display: block; color: #00BFFF; margin-bottom: 8px; font-weight: 600;">
              <ion-icon name="document-text-outline" style="vertical-align: middle; margin-right: 4px;"></ion-icon>
              Descrição
            </label>
            <ion-textarea 
              placeholder="Digite uma descrição (opcional)" 
              name="description"
              rows="4">${this.task.description}</ion-textarea>
          </div>
          
          <div style="margin-bottom: 20px;">
            <label style="display: block; color: #00BFFF; margin-bottom: 8px; font-weight: 600;">
              <ion-icon name="folder-outline" style="vertical-align: middle; margin-right: 4px;"></ion-icon>
              Categoria
            </label>
            <ion-select 
              placeholder="Selecione uma categoria" 
              name="category"
              value="${this.task.category}">
              <ion-select-option value="work">Trabalho</ion-select-option>
              <ion-select-option value="study">Estudo</ion-select-option>
              <ion-select-option value="personal">Pessoal</ion-select-option>
              <ion-select-option value="other">Outro</ion-select-option>
            </ion-select>
          </div>
          
          <div style="margin-bottom: 32px;">
            <label style="display: block; color: #00BFFF; margin-bottom: 12px; font-weight: 600;">
              <ion-icon name="alert-circle-outline" style="vertical-align: middle; margin-right: 4px;"></ion-icon>
              Prioridade
            </label>
            <div style="display: flex; gap: 12px;">
              <ion-button 
                class="priority-btn ${this.task.priority === "high" ? "active" : ""}" 
                data-priority="high" 
                expand="block" 
                fill="${this.task.priority === "high" ? "solid" : "outline"}"
                style="flex: 1; --border-color: var(--priority-high); --color: var(--priority-high); ${this.task.priority === "high" ? "--background: var(--priority-high);" : ""}">
                Alta
              </ion-button>
              <ion-button 
                class="priority-btn ${this.task.priority === "medium" ? "active" : ""}" 
                data-priority="medium" 
                expand="block" 
                fill="${this.task.priority === "medium" ? "solid" : "outline"}"
                style="flex: 1; --border-color: var(--priority-medium); --color: var(--priority-medium); ${this.task.priority === "medium" ? "--background: var(--priority-medium);" : ""}">
                Média
              </ion-button>
              <ion-button 
                class="priority-btn ${this.task.priority === "low" ? "active" : ""}" 
                data-priority="low" 
                expand="block" 
                fill="${this.task.priority === "low" ? "solid" : "outline"}"
                style="flex: 1; --border-color: var(--priority-low); --color: var(--priority-low); ${this.task.priority === "low" ? "--background: var(--priority-low);" : ""}">
                Baixa
              </ion-button>
            </div>
          </div>
          
          <ion-button 
            type="submit" 
            expand="block" 
            class="primary-btn"
            style="margin-top: 24px; height: 50px; font-size: 1.1rem;">
            <ion-icon slot="start" name="checkmark-circle-outline"></ion-icon>
            Atualizar Tarefa
          </ion-button>
        </form>
      </ion-content>
    `
  }

  attachEventListeners() {
    let selectedPriority = this.task.priority

    // Botão voltar
    this.querySelector(".back-btn").addEventListener("click", () => {
      window.location.hash = "/"
    })

    // Botões de prioridade
    this.querySelectorAll(".priority-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault()
        this.querySelectorAll(".priority-btn").forEach((b) => {
          b.classList.remove("active")
          b.setAttribute("fill", "outline")
        })
        btn.classList.add("active")
        btn.setAttribute("fill", "solid")
        selectedPriority = btn.dataset.priority
      })
    })

    // Submit do formulário
    this.querySelector(".task-form").addEventListener("submit", async (e) => {
      e.preventDefault()

      const formData = new FormData(e.target)
      const title = formData.get("title").trim()

      if (!title) {
        const toast = document.createElement("ion-toast")
        toast.message = "Por favor, digite um título para a tarefa"
        toast.duration = 2000
        toast.color = "danger"
        document.body.appendChild(toast)
        toast.present()
        return
      }

      const taskData = {
        title,
        description: formData.get("description").trim(),
        category: formData.get("category"),
        priority: selectedPriority,
      }

      await storageService.updateTask(this.taskId, taskData)

      // Toast de sucesso
      const toast = document.createElement("ion-toast")
      toast.message = "Tarefa atualizada com sucesso!"
      toast.duration = 2000
      toast.color = "success"
      toast.icon = "checkmark-circle"
      document.body.appendChild(toast)
      toast.present()

      // Volta para home
      setTimeout(() => {
        window.location.hash = "/"
      }, 500)
    })
  }
}

customElements.define("page-edit-task", EditTaskPage)
