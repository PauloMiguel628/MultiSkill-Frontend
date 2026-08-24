import Dexie from 'dexie';

export const db = new Dexie('MultiSkillDB_V2');

db.version(2).stores({
  users: '++id, email, role',
  courses: '++id, category, level, pathId',
  enrollments: '++id, userId, courseId',
  favorites: '++id, userId, courseId', 
  notes: '++id, userId, courseId, lessonId',
  paths: '++id, title',
  challenges: '++id, level',
  posts: '++id, userId, category'
});

export const seedDatabase = async () => {
  // Config users
  const usersCount = await db.users.count();
  if (usersCount === 0) {
    await db.users.add({
      name: 'Admin User',
      email: 'admin@multiskill.com',
      password: 'admin',
      role: 'admin',
      avatar: '',
      bio: 'Administrator of MultiSkill platform',
      skills: ['React', 'Node.js', 'TypeScript'],
      xp: 2500,
      level: 6,
      streak: 15,
      createdAt: new Date().toISOString()
    });
  }

  // Populate content if empty or very few
  const coursesCount = await db.courses.count();
  if (coursesCount < 5) {
    // Wipe old content to avoid duplicates during massive insert
    await db.paths.clear();
    await db.courses.clear();
    await db.challenges.clear();
    await db.posts.clear();

    // ----------------- PATHS -----------------
    const pathReact = await db.paths.add({
      title: 'Ignite - React',
      description: 'Especialize-se em Front-end construindo interfaces modernas, reativas e escaláveis.',
      color: '#04D361' // Green
    });

    const pathNode = await db.paths.add({
      title: 'Ignite - Node.js',
      description: 'Construa back-ends poderosos, APIs RESTful e microsserviços utilizando a stack JavaScript.',
      color: '#8257E5' // Purple
    });

    const pathReactNative = await db.paths.add({
      title: 'Ignite - React Native',
      description: 'Desenvolva aplicativos móveis nativos para iOS e Android utilizando uma única base de código.',
      color: '#00B37E' // Emerald
    });

    const pathDiscover = await db.paths.add({
      title: 'Discover - Base',
      description: 'Sua jornada na programação começa aqui. Aprenda HTML, CSS e JavaScript do zero.',
      color: '#FD951F' // Orange
    });
    
    const pathAI = await db.paths.add({
      title: 'Ignite - IA & Dados',
      description: 'Explore o mundo da inteligência artificial, Python e engenharia de dados.',
      color: '#00A8FF' // Light Blue
    });

    // ----------------- COURSES -----------------
    // Discover
    await db.courses.bulkAdd([
      {
        title: 'Fundamentos da Web (HTML/CSS)',
        description: 'Construa suas primeiras páginas web e entenda a estrutura da internet.',
        category: 'Front-end', level: 'beginner', pathId: pathDiscover, duration: 420, instructor: 'Mayk Brito',
        coverImage: 'https://images.unsplash.com/photo-1618477388954-7852f32655cb?w=800&q=80',
        modules: [{ moduleTitle: 'Começando', lessons: [{id: 101, title: 'O que é HTML', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', duration: 15}] }],
        createdAt: new Date().toISOString()
      },
      {
        title: 'Lógica de Programação com JS',
        description: 'Aprenda algoritmos, variáveis, laços de repetição e funções com JavaScript.',
        category: 'Front-end', level: 'beginner', pathId: pathDiscover, duration: 600, instructor: 'Mayk Brito',
        coverImage: 'https://images.unsplash.com/photo-1555099962-4199c345e5dd?w=800&q=80',
        modules: [{ moduleTitle: 'Variáveis', lessons: [{id: 102, title: 'Tipos Primitivos', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', duration: 20}] }],
        createdAt: new Date().toISOString()
      }
    ]);

    // React
    await db.courses.bulkAdd([
      {
        title: 'React Fundamentos',
        description: 'Aprenda React criando projetos reais. Domine componentes, estado, imutabilidade e propriedades.',
        category: 'Front-end', level: 'intermediate', pathId: pathReact, isProOnly: true, duration: 720, instructor: 'Diego Fernandes',
        coverImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
        modules: [
          { moduleTitle: 'Iniciando', lessons: [{id: 201, title: 'Iniciando com React', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', duration: 10}, {id: 202, title: 'Componentes', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', duration: 15}] },
          { moduleTitle: 'Hooks', lessons: [{id: 203, title: 'useState', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', duration: 25}] }
        ],
        createdAt: new Date().toISOString()
      },
      {
        title: 'Consumo de APIs e Performance',
        description: 'Aprenda a otimizar suas aplicações React e como realizar chamadas HTTP robustas.',
        category: 'Front-end', level: 'advanced', pathId: pathReact, duration: 840, instructor: 'Diego Fernandes',
        coverImage: 'https://images.unsplash.com/photo-1551033406-611cf9a28f67?w=800&q=80',
        modules: [{ moduleTitle: 'Data Fetching', lessons: [{id: 204, title: 'Axios e SWR', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', duration: 30}] }],
        createdAt: new Date().toISOString()
      },
      {
        title: 'Design Systems & Storybook',
        description: 'Crie e documente bibliotecas de componentes reutilizáveis utilizando Storybook.',
        category: 'Front-end', level: 'advanced', pathId: pathReact, duration: 500, instructor: 'Diego Fernandes',
        coverImage: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80',
        modules: [{ moduleTitle: 'Setup', lessons: [{id: 205, title: 'Configurando Storybook', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', duration: 20}] }],
        createdAt: new Date().toISOString()
      }
    ]);

    // Node
    await db.courses.bulkAdd([
      {
        title: 'Criando APIs Restful com Node',
        description: 'Aprenda Node.js construindo uma API completa do zero utilizando Express e TypeScript.',
        category: 'Back-end', level: 'intermediate', pathId: pathNode, duration: 900, instructor: 'Dani Leão',
        coverImage: 'https://images.unsplash.com/photo-1627398225058-eb31f8bf58b5?w=800&q=80',
        modules: [{ moduleTitle: 'Express Basics', lessons: [{id: 301, title: 'Rotas e Middlewares', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', duration: 22}] }],
        createdAt: new Date().toISOString()
      },
      {
        title: 'Bancos de Dados SQL e Prisma',
        description: 'Domine bancos relacionais utilizando PostgreSQL e a ORM Prisma.',
        category: 'Back-end', level: 'intermediate', pathId: pathNode, duration: 600, instructor: 'Dani Leão',
        coverImage: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&q=80',
        modules: [{ moduleTitle: 'Modelagem', lessons: [{id: 302, title: 'Tabelas e Relações', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', duration: 35}] }],
        createdAt: new Date().toISOString()
      },
      {
        title: 'Arquitetura SOLID no Back-end',
        description: 'Aplique princípios SOLID, Clean Architecture e Testes Automatizados no Node.',
        category: 'Back-end', level: 'advanced', pathId: pathNode, isProOnly: true, duration: 1200, instructor: 'Diego Fernandes',
        coverImage: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800&q=80',
        modules: [{ moduleTitle: 'Testes', lessons: [{id: 303, title: 'TDD com Jest', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', duration: 40}] }],
        createdAt: new Date().toISOString()
      }
    ]);

    // React Native
    await db.courses.bulkAdd([
      {
        title: 'Expo & React Native',
        description: 'Construa seu primeiro app móvel, acessando câmera e GPS utilizando Expo.',
        category: 'Mobile', level: 'intermediate', pathId: pathReactNative, isProOnly: true, duration: 650, instructor: 'Rodrigo',
        coverImage: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80',
        modules: [{ moduleTitle: 'Navegação', lessons: [{id: 401, title: 'React Navigation', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', duration: 25}] }],
        createdAt: new Date().toISOString()
      }
    ]);

    // AI
    await db.courses.bulkAdd([
      {
        title: 'Introdução ao Python e IA',
        description: 'Crie seus primeiros modelos de machine learning e chatbots usando Python.',
        category: 'Data Science', level: 'intermediate', pathId: pathAI, isProOnly: true, duration: 800, instructor: 'Fernanda',
        coverImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
        modules: [{ moduleTitle: 'Scikit-Learn', lessons: [{id: 501, title: 'Classificação Básica', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', duration: 30}] }],
        createdAt: new Date().toISOString()
      }
    ]);

    // ----------------- CHALLENGES -----------------
    await db.challenges.bulkAdd([
      {
        title: 'To-do List com React',
        description: 'Crie uma aplicação de lista de tarefas do zero, aplicando os conceitos de estado, imutabilidade e componentes.',
        level: 'beginner', xpReward: 150, pathId: pathReact,
        requirements: ['Adicionar nova tarefa', 'Marcar tarefa como concluída', 'Remover tarefa', 'Persistir no LocalStorage']
      },
      {
        title: 'API de Delivery (Node.js)',
        description: 'Construa uma API RESTful para um app de delivery, lidando com criação de restaurantes, cardápios e pedidos.',
        level: 'intermediate', xpReward: 300, pathId: pathNode,
        requirements: ['Autenticação JWT', 'Upload de imagens', 'Consultas com Prisma', 'Validação de dados com Zod']
      },
      {
        title: 'App de Finanças (React Native)',
        description: 'Desenvolva um aplicativo mobile para controle financeiro, com gráficos de gastos e navegação em abas.',
        level: 'intermediate', xpReward: 400, pathId: pathReactNative,
        requirements: ['Navegação bottom tabs', 'Gráficos SVG', 'Armazenamento offline com AsyncStorage']
      },
      {
        title: 'Design System (React)',
        description: 'Crie um Design System completo, do Figma para o código, exportando um pacote NPM.',
        level: 'advanced', xpReward: 600, pathId: pathReact,
        requirements: ['Configurar Storybook', 'Deploy no Vercel', 'Publicar pacote no NPM via Github Actions']
      },
      {
        title: 'Clone do Twitter UI',
        description: 'Recrie a interface do Twitter com HTML e CSS puros, focando em Grid e Flexbox.',
        level: 'beginner', xpReward: 100, pathId: pathDiscover,
        requirements: ['Layout Responsivo', 'Uso sem frameworks CSS', 'Animações de Hover']
      }
    ]);

    // ----------------- POSTS -----------------
    await db.posts.bulkAdd([
      { userId: 1, title: 'Como tipar o children em React 18?', content: 'Estou tendo dificuldades em tipar o children em um componente funcional. Qual a melhor abordagem?', category: 'React', likes: 5, replies: 2, createdAt: new Date().toISOString() },
      { userId: 1, title: 'Dúvida com relacionamentos no Prisma', content: 'Alguém tem um exemplo prático de um relacionamento N:N utilizando Prisma ORM?', category: 'Node.js', likes: 12, replies: 4, createdAt: new Date(Date.now() - 86400000).toISOString() },
      { userId: 1, title: 'Expo vs React Native CLI', content: 'Estou começando agora. Vale a pena ir direto para o Expo ou é melhor aprender o CLI primeiro?', category: 'Mobile', likes: 25, replies: 10, createdAt: new Date(Date.now() - 172800000).toISOString() },
      { userId: 1, title: 'Erro de CORS na API', content: 'Sempre que tento fazer fetch do frontend para minha API Node, tomo erro de CORS. Socorro!', category: 'Fullstack', likes: 3, replies: 1, createdAt: new Date(Date.now() - 3600000).toISOString() }
    ]);
  }
};

seedDatabase();
