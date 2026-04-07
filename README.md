# FlowState 🚀

> App de produtividade moderno com autenticação, tarefas, metas e acompanhamento de rotina.

![FlowState](https://img.shields.io/badge/React-18-61dafb?style=flat&logo=react)
![Vite](https://img.shields.io/badge/Vite-5-646cff?style=flat&logo=vite)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Funcionalidades

- 🔐 **Autenticação** — Cadastro e login com validação, hash de senha e sessão persistente
- ✅ **Tarefas** — CRUD completo com prioridade, categoria, prazo e filtros
- 🎯 **Metas** — Objetivos de curto, médio e longo prazo com progresso em slider
- 📅 **Rotina** — Template de dia ideal baseado em deep work
- 📊 **Produtividade** — Dashboard com streak, taxa de conclusão e gráficos
- 📱 **Mobile-first** — Bottom nav, drawer, modais como bottom sheet
- 💾 **Dados por usuário** — Cada conta tem seus próprios dados isolados (localStorage)

## 🏗️ Estrutura do projeto

```
flowstate/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── auth/
│   │   │   └── AuthScreen.jsx       # Tela de login/cadastro
│   │   ├── layout/
│   │   │   ├── Sidebar.jsx          # Sidebar desktop
│   │   │   ├── Drawer.jsx           # Drawer mobile
│   │   │   └── BottomNav.jsx        # Bottom navigation mobile
│   │   └── pages/
│   │       ├── Dashboard.jsx        # Página inicial
│   │       ├── Tasks.jsx            # Gerenciamento de tarefas
│   │       ├── Goals.jsx            # Metas e objetivos
│   │       ├── Routine.jsx          # Rotina diária
│   │       └── Productivity.jsx     # Métricas e insights
│   ├── hooks/
│   │   └── useAppData.js            # Hook principal de dados + auth
│   ├── lib/
│   │   ├── auth.js                  # Funções de autenticação
│   │   ├── storage.js               # Abstração de localStorage
│   │   └── constants.js             # Constantes e dados estáticos
│   ├── styles/
│   │   └── global.css               # CSS global e variáveis
│   ├── App.jsx                      # Componente raiz
│   └── main.jsx                     # Entry point
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

## 🚀 Como rodar

### Pré-requisitos
- Node.js 18+
- npm ou yarn

### Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/flowstate.git
cd flowstate

# Instale as dependências
npm install

# Rode em desenvolvimento
npm run dev
```

Acesse: `http://localhost:5173`

### Build para produção

```bash
npm run build
npm run preview
```

## 🌐 Deploy

### Vercel (recomendado)
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm run build
# Faça upload da pasta dist/ no Netlify
```

### GitHub Pages
```bash
# No vite.config.js, adicione: base: '/flowstate/'
npm run build
# Faça push da pasta dist/ para a branch gh-pages
```

## 🛠️ Stack

| Tecnologia | Uso |
|---|---|
| React 18 | UI e componentização |
| Vite 5 | Build tool e dev server |
| CSS Variables | Design system e temas |
| localStorage | Persistência de dados por usuário |

## 📂 Arquitetura de dados

Os dados são armazenados no `localStorage` com namespace por usuário:

```
auth:users           → mapa de todos os usuários cadastrados
auth:session         → sessão ativa (usuário logado)
u:{uid}:tasks        → tarefas do usuário
u:{uid}:goals        → metas do usuário
u:{uid}:streak       → streak do usuário
```

> ⚠️ **Nota:** Este projeto usa `localStorage` para persistência client-side. Para produção com múltiplos dispositivos, integre com uma API (Node.js + PostgreSQL recomendado — ver documentação de arquitetura).

## 🗺️ Roadmap

- [ ] Backend com Node.js + Fastify + PostgreSQL
- [ ] Autenticação com JWT + refresh tokens
- [ ] Notificações push (Service Worker)
- [ ] Integração com Google Calendar
- [ ] Modo offline (PWA)
- [ ] Gamificação (XP, níveis, badges)
- [ ] IA para sugestão de tarefas

## 📄 Licença

MIT © 2024 — FlowState
