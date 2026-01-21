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

## Arquitetura Antiga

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

## 🔄 Arquitetura e Fluxo de Dados

O GitCards utiliza uma arquitetura robusta baseada em **Typescript End-to-End**. O fluxo abaixo ilustra o ciclo de vida de uma requisição (ex: buscar um User Card), demonstrando como o **Frontend (Next.js)** atua como BFF (Backend-for-Frontend) usando Server Actions para se comunicar com o **Backend (Node.js)**.

```mermaid
sequenceDiagram
    autonumber
    actor User as 👤 Usuário
    box "Frontend (Next.js Client)" #000000
        participant UI as Client Component<br/>(Browser)
    end
    box "Frontend (Next.js Server)" #222222
        participant Action as ⚡ Server Action<br/>(Server-Side)
        participant Cache as 💾 Next.js Data Cache
    end
    box "Backend (Node.js/Fastify)" #333333
        participant API as API Route
        participant Service as ⚙️ Business Service
        participant ORM as Prisma ORM
    end
    participant DB as PostgreSQL

    Note over User, DB: 🚀 Início do Fluxo (Ex: Buscar Dados ou Mutação)

    User->>UI: Interage (Click / Form Submit)
    UI->>Action: Invoca Server Action<br/>(Chamada RPC criptografada)
    activate Action

    Note right of Action: 🔒 O browser não vê a URL<br/>do Backend Node.js

    Action->>Cache: Verifica Cache (Tags/Time)
    alt Cache Hit (Dados em cache)
        Cache-->>Action: Retorna dados cacheados
    else Cache Miss (Busca fresca)
        Action->>API: HTTP Fetch (Server-to-Server)
        activate API

        API->>Service: Chama Service.execute()
        activate Service

        Service->>ORM: Query (Prisma)
        activate ORM
        ORM->>DB: SQL Execution
        DB-->>ORM: Result Set
        deactivate ORM

        Service-->>API: Retorna Entidade de Domínio
        deactivate Service

        API-->>Action: HTTP 200 OK (JSON)
        deactivate API

        Action->>Cache: Armazena resultado (revalidateTag)
    end

    Action-->>UI: Retorna Dados Serializados (RSC Payload)
    deactivate Action

    UI-->>User: Atualiza Interface (Hydration)
```

Feito com 💜 para a comunidade dev.