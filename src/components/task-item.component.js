class TaskItem extends HTMLElement {
  connectedCallback() {
    this.render()
    this.attachEventListeners()
  }

  render() {
    const task = JSON.parse(this.getAttribute("task"))

    const priorityClass = `priority-${task.priority}`
    const categoryClass = `category-${task.category}`
    const completedClass = task.completed ? "completed" : ""

    // Tradução de categorias
    const categoryNames = {
      work: "Trabalho",
      study: "Estudo",
      personal: "Pessoal",
      other: "Outro",
    }

    // Tradução de prioridades
    const priorityNames = {
      high: "Alta",
      medium: "Média",
      low: "Baixa",
    }

    this.innerHTML = `
      <div class="task-card ${completedClass}" data-id="${task.id}">
        <div style="display: flex; align-items: flex-start; gap: 12px;">
          <ion-checkbox 
            class="task-checkbox" 
            ${task.completed ? "checked" : ""}
            style="margin-top: 4px;">
          </ion-checkbox>
          
          <div style="flex: 1;">
            <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
              <h3 class="task-title" style="margin: 0; color: #fff; font-size: 1.1rem; font-weight: 600;">
                ${task.title}
              </h3>
            </div>
            
            ${
              task.description
                ? `
              <p style="margin: 8px 0; color: #999; font-size: 0.9rem; line-height: 1.5;">
                ${task.description}
              </p>
            `
                : ""
            }
            
            <div style="display: flex; align-items: center; gap: 8px; margin-top: 12px; flex-wrap: wrap;">
              <span class="priority-badge ${priorityClass}">
                ${priorityNames[task.priority]}
              </span>
              <span class="category-badge ${categoryClass}">
                ${categoryNames[task.category]}
              </span>
            </div>
          </div>
          
          <div style="display: flex; gap: 8px;">
            <ion-button 
              class="edit-btn" 
              fill="clear" 
              size="small"
              style="--color: #00BFFF;">
              <ion-icon slot="icon-only" name="create-outline"></ion-icon>
            </ion-button>
            
            <ion-button 
              class="delete-btn" 
              fill="clear" 
              size="small"
              style="--color: #FF4757;">
              <ion-icon slot="icon-only" name="trash-outline"></ion-icon>
            </ion-button>
          </div>
        </div>
      </div>
    `
  }

  attachEventListeners() {
    const taskId = this.querySelector(".task-card").dataset.id

    // Checkbox toggle
    const checkbox = this.querySelector(".task-checkbox")
    checkbox.addEventListener("ionChange", (e) => {
      this.dispatchEvent(
        new CustomEvent("toggle-complete", {
          detail: { id: taskId },
          bubbles: true,
        }),
      )
    })

    // Botão editar
    const editBtn = this.querySelector(".edit-btn")
    editBtn.addEventListener("click", () => {
      this.dispatchEvent(
        new CustomEvent("edit-task", {
          detail: { id: taskId },
          bubbles: true,
        }),
      )
    })

    // Botão deletar
    const deleteBtn = this.querySelector(".delete-btn")
    deleteBtn.addEventListener("click", () => {
      this.dispatchEvent(
        new CustomEvent("delete-task", {
          detail: { id: taskId },
          bubbles: true,
        }),
      )
    })
  }
}

customElements.define("task-item", TaskItem)
