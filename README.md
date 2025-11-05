# 📱 Gerenciador de Tarefas Inteligente

Um aplicativo moderno de gerenciamento de tarefas (To-Do List) desenvolvido com **Ionic Framework 7**, **JavaScript (ES6+)** e **Capacitor 5**. Focado em simplicidade, desempenho e um design moderno de **cartoon tecnológico** (Azul Neon `#00BFFF` e Preto Fosco `#0D0D0D`).

---
<p align="center">
  <img src="face.png" alt="Capa do projeto" width="600">
</p>

## ✨ Funcionalidades

* **Gerenciamento Total:** Criar, editar, excluir e marcar tarefas como concluídas.
* **Organização:** Categorização (Trabalho, Estudo, Pessoal) e definição de Prioridade (Alta, Média, Baixa).
* **Interação:** Busca por texto e Filtros dinâmicos por Categoria/Prioridade.
* **Persistência:** 💾 Armazenamento local usando **Capacitor Storage API**.

---

## 🛠️ Tecnologias Principais

| Tecnologia | Função |
| :--- | :--- |
| **Ionic Framework 7** | Componentes de UI e Frontend. |
| **Capacitor 5** | Build nativo e acesso a APIs (Storage). |
| **JavaScript ES6+** | Lógica de aplicação. |

---

## 🚀 Como Executar o Projeto

### Pré-requisitos
Certifique-se de ter o **Node.js** e o **Ionic CLI** instalados.

#### 1. Clonar e Instalar Dependências

```bash
# Instalar dependências
npm install

# Rodar em ambiente de desenvolvimento
ionic serve
Acesse em: http://localhost:8100
````
#### 2. Build para Dispositivos Móveis

```bash
# Adicionar plataforma (android ou ios)
ionic capacitor add android

# Build e sincronizar
ionic build
ionic capacitor sync

# Abrir no IDE nativa (Android Studio/Xcode)
ionic capacitor open android
````

📄 Licença
Este projeto é de uso livre para fins pessoais e educacionais.
