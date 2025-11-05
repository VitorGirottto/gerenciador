import { storageService } from "../services/storage.service.js"

class AddTaskPage extends HTMLElement {
  connectedCallback() {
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
          <ion-title>Nova Tarefa</ion-title>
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
              rows="4">
            </ion-textarea>
          </div>
          
          <div style="margin-bottom: 20px;">
            <label style="display: block; color: #00BFFF; margin-bottom: 8px; font-weight: 600;">
              <ion-icon name="folder-outline" style="vertical-align: middle; margin-right: 4px;"></ion-icon>
              Categoria
            </label>
            <ion-select 
              placeholder="Selecione uma categoria" 
              name="category"
              value="other">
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
                class="priority-btn" 
                data-priority="high" 
                expand="block" 
                fill="outline"
                style="flex: 1; --border-color: var(--priority-high); --color: var(--priority-high);">
                Alta
              </ion-button>
              <ion-button 
                class="priority-btn active" 
                data-priority="medium" 
                expand="block" 
                fill="solid"
                style="flex: 1; --background: var(--priority-medium);">
                Média
              </ion-button>
              <ion-button 
                class="priority-btn" 
                data-priority="low" 
                expand="block" 
                fill="outline"
                style="flex: 1; --border-color: var(--priority-low); --color: var(--priority-low);">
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
            Salvar Tarefa
          </ion-button>
        </form>
      </ion-content>
    `
  }

  attachEventListeners() {
    let selectedPriority = "medium"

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

      await storageService.createTask(taskData)

      // Toast de sucesso
      const toast = document.createElement("ion-toast")
      toast.message = "Tarefa criada com sucesso!"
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

customElements.define("page-add-task", AddTaskPage)
