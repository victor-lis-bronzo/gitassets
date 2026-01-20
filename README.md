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
sequenceDiagram
    autonumber
    actor User as 👤 Usuário
    box "Frontend (Next.js)" #000000
        participant Page as Page/Component
        participant Hook as React Query Hook<br/>(useGetUserCard)
        participant Client as API Client<br/>(Axios)
    end
    box "Backend (Node.js/Fastify)" #333333
        participant Route as Fastify Route<br/>(Controller)
        participant Service as Business Service<br/>(UserCardService)
        participant Prisma as Prisma ORM
    end
    participant DB as PostgreSQL

    Note over User, DB: 🚀 Início do Fluxo de Leitura (Ex: Get Card)

    User->>Page: Acessa a página de detalhes
    Page->>Hook: Chama hook useGetUserCard(id)
    activate Hook
    Hook->>Client: Executa função de fetch
    Client->>Route: HTTP GET /user-cards/:id
    activate Route
    
    Note right of Client: Validação de Auth (JWT)<br/>via Middleware

    Route->>Route: Valida Params com Zod
    Route->>Service: Chama UserCardService.findById(id)
    activate Service
    
    Service->>Prisma: prisma.userCard.findUnique()
    activate Prisma
    Prisma->>DB: Query SQL
    DB-->>Prisma: Retorna dados brutos
    deactivate Prisma
    
    Service->>Service: Valida retorno com Zod Schema
    Service-->>Route: Retorna Objeto UserCard
    deactivate Service

    Route-->>Client: HTTP 200 OK (JSON)
    deactivate Route

    Client-->>Hook: Resolve Promise com dados
    Hook-->>Page: Atualiza estado (data, isLoading)
    deactivate Hook
    
    Page-->>User: Renderiza o Card SVG na tela
```

---

Feito com 💜 para a comunidade dev.

