# 📱 Gerenciador de Tarefas Inteligente

Um aplicativo moderno de gerenciamento de tarefas desenvolvido com **Ionic Framework**, **HTML**, **CSS** e **JavaScript** + **Capacitor**.

## 🎨 Design

- **Tema**: Cartoon moderno com cores azul neon (#00BFFF) e preto fosco (#0D0D0D)
- **Tipografia**: Poppins (Google Fonts)
- **Estilo**: Divertido, limpo e tecnológico
- **Tema escuro** por padrão

## ✨ Funcionalidades

- ✅ Criar, editar e excluir tarefas
- 📁 Categorizar tarefas (Trabalho, Estudo, Pessoal, Outro)
- 🎯 Definir prioridade (Alta, Média, Baixa)
- ✔️ Marcar tarefas como concluídas
- 🔍 Buscar tarefas por texto
- 🎛️ Filtrar por categoria e prioridade
- 💾 Persistência local com Capacitor Storage API

## 📂 Estrutura do Projeto

\`\`\`
gerenciador-tarefas-inteligente/
├── index.html
├── package.json
├── README.md
├── src/
│   ├── app.js
│   ├── components/
│   │   ├── task-item.component.js
│   │   └── filter-modal.component.js
│   ├── pages/
│   │   ├── home.page.js
│   │   ├── add-task.page.js
│   │   └── edit-task.page.js
│   ├── services/
│   │   └── storage.service.js
│   └── theme/
│       ├── variables.css
│       └── global.css
\`\`\`

## 🚀 Como Executar

### Opção 1: Servidor Local Simples

\`\`\`bash
# Usando Python 3
python -m http.server 8000

# Ou usando Node.js
npx http-server -p 8000
\`\`\`

Acesse: `http://localhost:8000`

### Opção 2: Ionic CLI (Recomendado)

\`\`\`bash
# Instalar Ionic CLI globalmente
npm install -g @ionic/cli

# Instalar dependências
npm install

# Executar o app
ionic serve
\`\`\`

### Opção 3: Build para Mobile

\`\`\`bash
# Adicionar plataforma
ionic capacitor add android
ionic capacitor add ios

# Build e sincronizar
ionic build
ionic capacitor sync

# Abrir no Android Studio ou Xcode
ionic capacitor open android
ionic capacitor open ios
\`\`\`

## 🛠️ Tecnologias Utilizadas

- **Ionic Framework 7** - UI Components
- **Capacitor 5** - Native APIs
- **JavaScript ES6+** - Lógica do aplicativo
- **CSS3** - Estilização customizada
- **HTML5** - Estrutura
- **Capacitor Storage API** - Persistência local

## 📱 Funcionalidades por Página

### Home Page
- Lista de todas as tarefas
- Barra de busca
- Botão de filtro
- FAB para adicionar nova tarefa
- Ações: marcar como concluída, editar, excluir

### Add/Edit Task Page
- Formulário com campos:
  - Título (obrigatório)
  - Descrição (opcional)
  - Categoria (seletor)
  - Prioridade (botões coloridos)
- Validação de campos
- Toast de confirmação

### Filter Modal
- Filtro por categoria
- Filtro por prioridade
- Botão para limpar filtros
- Aplicação em tempo real

## 🎯 Próximas Melhorias

- [ ] Adicionar data de vencimento
- [ ] Notificações push
- [ ] Sincronização em nuvem
- [ ] Temas personalizáveis
- [ ] Estatísticas e gráficos
- [ ] Compartilhamento de tarefas

## 📄 Licença

Este projeto é livre para uso pessoal e educacional.

---

Desenvolvido com 💙 usando Ionic Framework
