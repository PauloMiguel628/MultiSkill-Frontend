# MultiSkill 🚀

Bem-vindo ao **MultiSkill**, uma plataforma de ensino inovadora focada no desenvolvimento de habilidades para programadores e profissionais de tecnologia, simulando uma experiência premium com foco em usabilidade, gamificação e interatividade. 

> O MultiSkill foi construído como um portal educacional completo, inspirado nas melhores plataformas de cursos tech do mercado, contando com gerenciamento de estado avançado e um banco de dados local robusto.

---

## ✨ Funcionalidades

A aplicação possui um escopo massivo de funcionalidades que vão desde o aprendizado até a retenção de usuários:

- **Autenticação de Usuários:** Sistema de Login e Registro completo, com persistência de sessão.
- **Painel do Aluno (Dashboard):** Visualização de progresso, xp acumulado, estatísticas, aulas recentes e métricas de estudo (streak).
- **Catálogo de Cursos:** Catálogo dinâmico com separação entre cursos Gratuitos e exclusivos (MultiSkill ONE).
- **Player de Vídeo Profissional:** Área de consumo de conteúdo com abas de cronograma (módulos e aulas), materiais complementares e um bloco de anotações persistente.
- **Minha Jornada (Trilhas):** Agrupamento de cursos em trilhas de conhecimento (ex: React, Node.js, Inteligência Artificial).
- **Projetos e Desafios:** Área focada em desafios práticos com recompensas em XP e requisitos técnicos.
- **Fórum & Comunidade:** Espaço para networking, tirar dúvidas e interagir com outros devs.
- **Plano de Assinaturas & Checkout:** Tela de planos com comparação e um fluxo de checkout completo com sistema de cupons de desconto, upsell (Adicione e economize) e upgrade instantâneo de conta.
- **Programa de Indicações (Indique e ganhe):** Sistema de referências, gerador automático de link por usuário e integração de pontuação.
- **Perfil e Certificados:** Visualização e atualização de dados da conta, gerenciamento de assinaturas e geração em tempo real de **Certificados PDF estáticos e personalizados** para cursos concluídos.
- **Painel Administrativo (Admin Panel):** Sistema de permissões onde contas admin têm acesso a um dashboard CRUD super completo com abas para gerenciar (Criar, Editar, Excluir) os Cursos, Trilhas da Jornada e Desafios.

---

## 🛠️ Tecnologias Utilizadas

Este projeto foi desenhado focando em performance, componentização e escalabilidade no front-end:

- **[React 18](https://reactjs.org/)**: Biblioteca core para construção de interfaces.
- **[Vite](https://vitejs.dev/)**: Bundler ultrarrápido utilizado para build e desenvolvimento.
- **[Styled-Components](https://styled-components.com/)**: CSS-in-JS para criação de componentes estilizados com escopo local e suporte a temas globais (Dark Mode nativo e Neon accents).
- **[Framer Motion](https://www.framer.com/motion/)**: Biblioteca para animações fluidas, transições de páginas e efeitos de hover avançados.
- **[Dexie.js](https://dexie.org/)**: Um wrapper minimalista para o IndexedDB do navegador. A aplicação funciona com um banco de dados relacional 100% *client-side*, simulando perfeitamente o comportamento de um servidor/API!
- **[React Router DOM](https://reactrouter.com/)**: Gerenciamento de rotas e navegação client-side.
- **[Lucide React](https://lucide.dev/)**: Conjunto de ícones leves e escaláveis.
- **[jsPDF](https://parall.ax/products/jspdf)**: Biblioteca para desenhar, renderizar e realizar download dos certificados de conclusão diretamente do navegador.

---

## 📂 Estrutura de Arquivos

A arquitetura do projeto segue o padrão de componentização de aplicações React modernas:

```text
multiskill/
│
├── public/                 # Assets estáticos servidos diretamente (favicon, fontes)
│
├── src/                    # Código fonte principal
│   ├── assets/             # Imagens, vetores e logos (hero.png, svgs)
│   ├── components/         # Componentes React reutilizáveis
│   │   ├── Button.jsx      # Botões padronizados e variantes
│   │   ├── Card.jsx        # Containers base da interface
│   │   ├── Header.jsx      # Barra de navegação superior, notificações e avatar
│   │   ├── Input.jsx       # Campos de texto genéricos
│   │   ├── Layout.jsx      # Wrapper principal que estrutura a Sidebar + Conteúdo
│   │   └── Sidebar.jsx     # Menu lateral retrátil e responsivo
│   │
│   ├── context/            # Context API (Estados Globais)
│   │   ├── AuthContext.jsx # Gerencia o estado do usuário logado (isPro, auth token sim)
│   │   └── ThemeContext.jsx# Toggle e controle de temas (Dark/Light)
│   │
│   ├── db/                 # Banco de dados Local
│   │   └── db.js           # Esquemas Dexie (users, courses, enrollments...) e Seed (dados iniciais)
│   │
│   ├── pages/              # Páginas conectadas as rotas do Router
│   │   ├── AdminPanel.jsx  # Painel de CRUD para o administrador
│   │   ├── Challenges.jsx  # Projetos práticos
│   │   ├── Checkout.jsx    # Fluxo de pagamento, upsell e cupons
│   │   ├── Community.jsx   # Fórum
│   │   ├── CourseCatalog.jsx # Listagem de cursos (Free e PRO)
│   │   ├── CourseDetails.jsx # Landing page do curso e ementa
│   │   ├── Dashboard.jsx   # Painel do aluno
│   │   ├── Login.jsx       # Login
│   │   ├── Paths.jsx       # Trilhas do conhecimento
│   │   ├── Plans.jsx       # Página de vendas e comparação de planos
│   │   ├── Player.jsx      # Reprodutor de vídeo e anotações
│   │   ├── Profile.jsx     # Configurações do usuário e certificados
│   │   ├── Referrals.jsx   # Indique e Ganhe
│   │   └── Register.jsx    # Cadastro de usuário
│   │
│   ├── styles/             # Estilização global
│   │   ├── global.js       # Reset CSS e fontes globais
│   │   └── theme.js        # Paleta de cores (primária, secundária, dark, etc) e bordas
│   │
│   ├── utils/              # Funções de auxílio genéricas
│   │   └── generateCertificate.js # Lógica de desenho com jsPDF
│   │
│   ├── App.css             # Estilos de apoio
│   ├── App.jsx             # Roteador Principal (React Router) e Providers
│   ├── index.css           # Estilos base
│   └── main.jsx            # Entry point do React
│
├── package.json            # Dependências e scripts do projeto
├── vite.config.js          # Configurações do empacotador
└── README.md               # Documentação do projeto
```

---

## ⚙️ Instruções de Instalação e Execução

### Pré-requisitos
Certifique-se de ter o [Node.js](https://nodejs.org/) instalado em sua máquina. Recomenda-se a versão `18.x` ou superior.

### 1. Clonando ou descompactando
Baixe o projeto e acesse a pasta raiz no seu terminal:
\`\`\`bash
cd multiskill
\`\`\`

### 2. Instalando as dependências
Rode o seguinte comando para baixar todos os pacotes (React, Vite, Styled-Components, Dexie, jsPDF, etc):
\`\`\`bash
npm install
\`\`\`

### 3. Executando o Servidor de Desenvolvimento
Para iniciar a aplicação no modo de desenvolvimento (com HMR):
\`\`\`bash
npm run dev
\`\`\`
O Vite iniciará o servidor rapidamente. Basta abrir o seu navegador no endereço: **`http://localhost:5173`** (ou a porta mostrada no terminal).

### 4. Dica de Acesso (Login Automático)
Como a aplicação utiliza o banco de dados do seu próprio navegador (IndexedDB) e já vem com um arquivo de `seed` configurado para hidratar os dados no primeiro acesso, você pode acessar a **área administrativa** fazendo login com as seguintes credenciais padrão:
- **Email**: `admin@multiskill.com`
- **Senha**: `admin`

Para simular o acesso de um aluno comum, crie uma nova conta clicando em "Criar conta" na tela inicial.

---

## 🏗️ Build para Produção

Se desejar compilar o código para colocar o site no ar (deploy):
\`\`\`bash
npm run build
\`\`\`
Os arquivos otimizados e minificados serão gerados dentro da pasta `dist/`, prontos para serem hospedados na Vercel, Netlify, S3, ou qualquer outro serviço de hospedagem estática.

---
**Desenvolvido com 💚 focado na comunidade Dev!**
