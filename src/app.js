/**
 * App.js - Inicialização do aplicativo
 * Configura roteamento e inicializa serviços
 */

import { storageService } from "./services/storage.service.js"

// Inicializa o storage service
storageService.init()

// Configuração de roteamento simples
function handleRouting() {
  const hash = window.location.hash || "#/"
  const nav = document.querySelector("ion-nav")

  if (!nav) return

  if (hash === "#/" || hash === "") {
    nav.setRoot("page-home")
  } else if (hash === "#/add") {
    nav.push("page-add-task")
  } else if (hash.startsWith("#/edit/")) {
    nav.push("page-edit-task")
  }
}

// Escuta mudanças de rota
window.addEventListener("hashchange", handleRouting)

// Inicializa roteamento quando o app estiver pronto
document.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    handleRouting()
  }, 100)
})

console.log("🚀 Gerenciador de Tarefas Inteligente iniciado!")
