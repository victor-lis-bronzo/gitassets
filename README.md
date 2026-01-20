# ![Git Cards Banner](https://gitcards.api.victorlisbronzo.me/card/cmjhew7bb00032ajvo8q4vzpw?v=1)

# GitCards 🚀

**Transforme seu perfil do GitHub em uma vitrine profissional.**

O **GitCards** é uma plataforma inovadora onde desenvolvedores podem adquirir assets SVG exclusivos e dinâmicos para personalizar seus READMEs do GitHub. Destaque suas estatísticas, tecnologias e conquistas com estilo.

---

## 🎯 O Pitch

Seu perfil do GitHub é o seu currículo moderno. Mas a maioria dos READMEs são apenas texto e listas sem graça.

O **GitCards** resolve isso oferecendo uma loja de **Cards SVG Premium**. Não são apenas imagens estáticas; são componentes que podem exibir informações, trazer identidade visual e profissionalismo para o seu portfólio.

### Por que usar o GitCards?

- **🎨 Design Premium**: Assets criados por designers, focados na estética developer.
- **⚡ Leve e Rápido**: SVGs otimizados que não pesam no carregamento do seu perfil.
- **🛠️ Fácil Integração**: Basta copiar a URL e colar no seu Markdown.
- **💳 Compra Simples**: Integração segura com Mercado Pago.

---

## 🛠️ Stack Tecnológica

Este repositório contém o código fonte completo da plataforma, construído com tecnologias modernas:

### Monorepo (TurboRepo)
- **Frontend**: [Next.js](https://nextjs.org/) (App Router)
- **Backend**: [Node.js](https://nodejs.org/) com [Fastify](https://www.fastify.io/)
- **Database**: PostgreSQL com [Prisma ORM](https://www.prisma.io/)
- **Estilização**: Tailwind CSS
- **Pagamentos**: Integração com Mercado Pago
- **Infraestrutura**: Docker & Nginx

---

## 📂 Estrutura do Projeto

- `/nextjs`: Aplicação Frontend (Loja e Dashboard).
- `/nodejs`: API RESTful (Gerenciamento de usuários, compras e entrega de assets).
- `/packages`: Bibliotecas compartilhadas (Schemas Zod, Tipos).
- `/nginx`: Configurações de proxy reverso.

---

## CRUCIAL

```mermaid
flowchart LR
    subgraph Root[Project Root]
        direction TB
        NextJS[Next.js (Frontend)]
        NodeJS[Node.js (Backend)]
        Packages[Packages (Shared Schemas)]
        Nginx[Nginx (Proxy)]
    end
    
    NextJS -->|API Calls| NodeJS
    NodeJS -->|Database Access| PostgreSQL[(PostgreSQL)]
    NodeJS -->|Shared Types| Packages
    Packages -->|Zod Schemas| NextJS
    Nginx -->|Reverse Proxy| NextJS & NodeJS
```

---

Feito com 💜 para a comunidade dev.

