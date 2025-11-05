class FilterModal extends HTMLElement {
  constructor() {
    super()
    this.selectedCategory = null
    this.selectedPriority = null
  }

  connectedCallback() {
    this.render()
    this.attachEventListeners()
  }

  render() {
    this.innerHTML = `
      <ion-header>
        <ion-toolbar>
          <ion-title>Filtrar Tarefas</ion-title>
          <ion-buttons slot="end">
            <ion-button class="close-btn">
              <ion-icon slot="icon-only" name="close"></ion-icon>
            </ion-button>
          </ion-buttons>
        </ion-toolbar>
      </ion-header>
      
      <ion-content class="ion-padding">
        <div style="margin-bottom: 24px;">
          <h4 style="color: #00BFFF; margin-bottom: 12px; font-weight: 600;">
            <ion-icon name="folder-outline" style="vertical-align: middle; margin-right: 8px;"></ion-icon>
            Categoria
          </h4>
          <div class="filter-buttons">
            <ion-button class="filter-btn category-btn" data-value="all" fill="outline">
              Todas
            </ion-button>
            <ion-button class="filter-btn category-btn" data-value="work" fill="outline">
              Trabalho
            </ion-button>
            <ion-button class="filter-btn category-btn" data-value="study" fill="outline">
              Estudo
            </ion-button>
            <ion-button class="filter-btn category-btn" data-value="personal" fill="outline">
              Pessoal
            </ion-button>
            <ion-button class="filter-btn category-btn" data-value="other" fill="outline">
              Outro
            </ion-button>
          </div>
        </div>
        
        <div style="margin-bottom: 24px;">
          <h4 style="color: #00BFFF; margin-bottom: 12px; font-weight: 600;">
            <ion-icon name="alert-circle-outline" style="vertical-align: middle; margin-right: 8px;"></ion-icon>
            Prioridade
          </h4>
          <div class="filter-buttons">
            <ion-button class="filter-btn priority-btn" data-value="all" fill="outline">
              Todas
            </ion-button>
            <ion-button class="filter-btn priority-btn" data-value="high" fill="outline">
              Alta
            </ion-button>
            <ion-button class="filter-btn priority-btn" data-value="medium" fill="outline">
              Média
            </ion-button>
            <ion-button class="filter-btn priority-btn" data-value="low" fill="outline">
              Baixa
            </ion-button>
          </div>
        </div>
        
        <div style="display: flex; gap: 12px; margin-top: 32px;">
          <ion-button expand="block" class="clear-filters-btn" fill="outline" style="flex: 1;">
            Limpar Filtros
          </ion-button>
          <ion-button expand="block" class="apply-filters-btn primary-btn" style="flex: 1;">
            Aplicar
          </ion-button>
        </div>
      </ion-content>
    `
  }

  attachEventListeners() {
    // Botão fechar
    this.querySelector(".close-btn").addEventListener("click", () => {
      this.dispatchEvent(new CustomEvent("close-modal", { bubbles: true }))
    })

    // Botões de categoria
    this.querySelectorAll(".category-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        this.querySelectorAll(".category-btn").forEach((b) => b.classList.remove("active"))
        btn.classList.add("active")
        this.selectedCategory = btn.dataset.value === "all" ? null : btn.dataset.value
      })
    })

    // Botões de prioridade
    this.querySelectorAll(".priority-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        this.querySelectorAll(".priority-btn").forEach((b) => b.classList.remove("active"))
        btn.classList.add("active")
        this.selectedPriority = btn.dataset.value === "all" ? null : btn.dataset.value
      })
    })

    // Limpar filtros
    this.querySelector(".clear-filters-btn").addEventListener("click", () => {
      this.selectedCategory = null
      this.selectedPriority = null
      this.querySelectorAll(".filter-btn").forEach((btn) => btn.classList.remove("active"))
    })

    // Aplicar filtros
    this.querySelector(".apply-filters-btn").addEventListener("click", () => {
      this.dispatchEvent(
        new CustomEvent("apply-filters", {
          detail: {
            category: this.selectedCategory,
            priority: this.selectedPriority,
          },
          bubbles: true,
        }),
      )
    })
  }
}

customElements.define("filter-modal", FilterModal)
