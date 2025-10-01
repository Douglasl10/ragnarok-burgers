# 🔥 Ragnarok Burgers

<div align="center">
  <img src="public/fundo.png" alt="Ragnarok Burgers Banner" width="100%">
  
  <p align="center">
    <strong>Uma hamburgueria épica inspirada na mitologia nórdica</strong>
  </p>
  
  <p align="center">
    Site moderno e responsivo com tema viking, desenvolvido com Next.js 14, TypeScript e Tailwind CSS
  </p>

  <p align="center">
    <a href="#-sobre">Sobre</a> •
    <a href="#-tecnologias">Tecnologias</a> •
    <a href="#-funcionalidades">Funcionalidades</a> •
    <a href="#-instalação">Instalação</a> •
    <a href="#-como-usar">Como Usar</a> •
    <a href="#-estrutura">Estrutura</a> •
    <a href="#-deploy">Deploy</a>
  </p>
</div>

---

## 📖 Sobre

**Ragnarok Burgers** é um site de hamburgueria temática que combina a estética épica da mitologia nórdica com uma experiência web moderna e envolvente. O projeto utiliza as cores **preto**, **laranja** e **branco** para criar um visual impactante e memorável.

O site apresenta:
- Design responsivo que funciona perfeitamente em dispositivos móveis, tablets e desktops
- Animações suaves e transições elegantes
- Cardápio interativo com hambúrgueres temáticos
- Interface intuitiva e acessível
- Performance otimizada com Next.js 14

---

## 🚀 Tecnologias

Este projeto foi desenvolvido com as seguintes tecnologias:

### Core
- **[Next.js 14](https://nextjs.org/)** - Framework React com App Router
- **[React 18](https://react.dev/)** - Biblioteca JavaScript para interfaces
- **[TypeScript](https://www.typescriptlang.org/)** - Superset JavaScript com tipagem estática

### Estilização
- **[Tailwind CSS](https://tailwindcss.com/)** - Framework CSS utilitário
- **[shadcn/ui](https://ui.shadcn.com/)** - Componentes UI reutilizáveis
- **[Lucide React](https://lucide.dev/)** - Biblioteca de ícones

### Utilitários
- **[class-variance-authority](https://cva.style/)** - Gerenciamento de variantes de componentes
- **[clsx](https://github.com/lukeed/clsx)** - Utilitário para classes condicionais
- **[tailwind-merge](https://github.com/dcastil/tailwind-merge)** - Merge inteligente de classes Tailwind

---

## ✨ Funcionalidades

- ✅ **Design Responsivo** - Adaptável a todos os tamanhos de tela
- ✅ **Tema Nórdico** - Estética viking com elementos mitológicos
- ✅ **Cardápio Interativo** - Cards de hambúrgueres com hover effects
- ✅ **Navegação Suave** - Scroll suave entre seções
- ✅ **Animações** - Transições e efeitos visuais elegantes
- ✅ **Performance Otimizada** - Carregamento rápido e eficiente
- ✅ **SEO Friendly** - Otimizado para motores de busca
- ✅ **Acessibilidade** - Seguindo padrões WCAG

---

## 📋 Pré-requisitos

Antes de começar, você precisa ter instalado em sua máquina:

- **[Node.js](https://nodejs.org/)** (versão 18 ou superior)
- **[npm](https://www.npmjs.com/)** ou **[yarn](https://yarnpkg.com/)**
- **[Git](https://git-scm.com/)**
- Editor de código (recomendado: **[VSCode](https://code.visualstudio.com/)**)

### Extensões VSCode Recomendadas

- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- Auto Rename Tag
- Prettier - Code formatter
- TypeScript Importer

---

## 🔧 Instalação

### 1. Clone o repositório

\`\`\`bash
git clone https://github.com/Douglasl10/ragnarok-burgers
cd ragnarok-burgers
\`\`\`

### 2. Instale as dependências

\`\`\`bash
npm install
# ou
yarn install
\`\`\`

### 3. Configure o shadcn/ui (se necessário)

\`\`\`bash
npx shadcn@latest init
\`\`\`

Durante a instalação, escolha:
- ✔ TypeScript: **Yes**
- ✔ Style: **Default**
- ✔ Base color: **Slate**
- ✔ Global CSS: **app/globals.css**
- ✔ CSS variables: **Yes**
- ✔ Tailwind config: **tailwind.config.js**
- ✔ Components alias: **components**
- ✔ Utils alias: **lib/utils**

### 4. Instale os componentes UI

\`\`\`bash
npx shadcn@latest add button card
\`\`\`

---

## 🎮 Como Usar

### Modo Desenvolvimento

Inicie o servidor de desenvolvimento:

\`\`\`bash
npm run dev
# ou
yarn dev
\`\`\`

Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

### Build para Produção

Crie uma build otimizada:

\`\`\`bash
npm run build
# ou
yarn build
\`\`\`

### Iniciar Servidor de Produção

\`\`\`bash
npm run start
# ou
yarn start
\`\`\`

### Verificar Código

Execute o linter:

\`\`\`bash
npm run lint
# ou
yarn lint
\`\`\`

---

## 📁 Estrutura do Projeto

\`\`\`
ragnarok-burgers/
├── app/
│   ├── globals.css          # Estilos globais e variáveis CSS
│   ├── layout.tsx           # Layout principal da aplicação
│   └── page.tsx             # Página inicial (home)
│
├── components/
│   ├── ui/                  # Componentes base do shadcn/ui
│   │   ├── button.tsx       # Componente de botão
│   │   └── card.tsx         # Componente de card
│   │
│   ├── header.tsx           # Cabeçalho com navegação
│   ├── hero.tsx             # Seção hero principal
│   ├── menu.tsx             # Cardápio de hambúrgueres
│   ├── about.tsx            # Seção sobre a hamburgueria
│   └── footer.tsx           # Rodapé com informações
│
├── lib/
│   └── utils.ts             # Funções utilitárias (cn, etc)
│
├── public/
│   └── images/              # Imagens e assets estáticos
│
├── .eslintrc.json           # Configuração do ESLint
├── .gitignore               # Arquivos ignorados pelo Git
├── next.config.mjs          # Configuração do Next.js
├── package.json             # Dependências e scripts
├── postcss.config.mjs       # Configuração do PostCSS
├── README.md                # Documentação do projeto
├── tailwind.config.ts       # Configuração do Tailwind CSS
└── tsconfig.json            # Configuração do TypeScript
\`\`\`

---

## 🎨 Componentes

### Header
Cabeçalho fixo com navegação responsiva e logo da hamburgueria.

\`\`\`tsx
import { Header } from '@/components/header'

<Header />
\`\`\`

### Hero
Seção principal com call-to-action e imagem de destaque.

\`\`\`tsx
import { Hero } from '@/components/hero'

<Hero />
\`\`\`

### Menu
Cardápio interativo com cards de hambúrgueres temáticos.

\`\`\`tsx
import { Menu } from '@/components/menu'

<Menu />
\`\`\`

### About
Seção sobre a história e valores da hamburgueria.

\`\`\`tsx
import { About } from '@/components/about'

<About />
\`\`\`

### Footer
Rodapé com informações de contato e redes sociais.

\`\`\`tsx
import { Footer } from '@/components/footer'

<Footer />
\`\`\`

---

## 🎨 Customização

### Cores

As cores do tema podem ser personalizadas no arquivo `app/globals.css`:

\`\`\`css
:root {
  --background: 0 0% 0%;           /* Preto */
  --foreground: 0 0% 100%;         /* Branco */
  --primary: 24 100% 50%;          /* Laranja */
  --accent: 39 100% 50%;           /* Dourado */
}
\`\`\`

### Fontes

As fontes são configuradas no `app/layout.tsx`:

\`\`\`tsx
import { Cinzel, Inter } from 'next/font/google'

const cinzel = Cinzel({ 
  subsets: ['latin'],
  variable: '--font-viking'
})

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-sans'
})
\`\`\`

### Adicionar Novos Hambúrgueres

Edite o array `burgers` em `components/menu.tsx`:

\`\`\`tsx
const burgers = [
  {
    name: "Novo Hambúrguer",
    description: "Descrição deliciosa",
    price: "R$ 29,90",
    image: "/caminho/para/imagem.jpg"
  },
  // ... outros hambúrgueres
]
\`\`\`

---

## 🚀 Deploy

### Vercel (Recomendado)

1. Faça push do código para o GitHub
2. Acesse [vercel.com](https://vercel.com)
3. Importe o repositório
4. Configure as variáveis de ambiente (se necessário)
5. Deploy automático!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/seu-usuario/ragnarok-burgers)

### Outras Plataformas

- **Netlify**: Conecte o repositório e faça deploy
- **Railway**: Suporta Next.js nativamente
- **AWS Amplify**: Deploy com CI/CD integrado

---

## 🤝 Contribuindo

Contribuições são sempre bem-vindas! Para contribuir:

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

---

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

## 👨‍💻 Autor

Desenvolvido com ⚔️ por **[Douglas Oliveira]**

- GitHub: [@seu-usuario](https://github.com/Douglasl10)
- LinkedIn: [Douglas Oliveira](https://linkedin.com/in/douglas-pagina-oliveira)

---

## 🙏 Agradecimentos

- [Next.js](https://nextjs.org/) pela incrível framework
- [Vercel](https://vercel.com/) pela plataforma de deploy
- [shadcn/ui](https://ui.shadcn.com/) pelos componentes elegantes
- [Tailwind CSS](https://tailwindcss.com/) pelo sistema de design
- Mitologia Nórdica pela inspiração épica

---

<div align="center">
  <p>Feito com 🔥 e ⚔️</p>
  <p>Que Odin abençoe seus hambúrgueres!</p>
</div>
