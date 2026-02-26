# Empreendedorismo SC

Sistema CRUD para gestão de empreendimentos do estado de Santa Catarina. Permite cadastrar, listar, editar e remover empreendimentos com informações como nome, empreendedor responsável, município, segmento de atuação, contato e status.

## Vídeo Pitch

> [Link para o vídeo pitch](https://youtu.be/_Eu49NmIegE)

## Tecnologias

### Back-end (`/server`)

- **Node.js** + **Express** — servidor HTTP e API REST
- **TypeScript** — tipagem estática
- **Drizzle ORM** — mapeamento objeto-relacional
- **PostgreSQL** — banco de dados relacional (via Docker)
- **Zod** — validação de dados
- **Vitest** — testes unitários

### Front-end (`/client`)

- **React 18** — interface de usuário
- **Vite** — bundler e dev server
- **TypeScript** — tipagem estática
- **Tailwind CSS** — estilização utilitária
- **shadcn/ui** — componentes de UI (Radix UI)
- **Sonner** — notificações toast
- **Vitest** + **Testing Library** — testes unitários

### Infraestrutura

- **Docker Compose** — PostgreSQL containerizado

## Estrutura do Projeto

```
├── docker-compose.yml          # PostgreSQL
├── server/                     # API REST (Express)
│   ├── src/
│   │   ├── domain/             # Entidades e contratos
│   │   │   ├── empreendimento.ts   # Entidade + validação (Zod)
│   │   │   └── repository.ts      # Interface do repositório
│   │   ├── application/        # Casos de uso
│   │   │   └── empreendimento-service.ts
│   │   ├── infrastructure/     # Implementações concretas
│   │   │   ├── database.ts
│   │   │   ├── schema.ts          # Schema Drizzle
│   │   │   └── empreendimento-repository.ts
│   │   └── interface/          # Camada HTTP
│   │       └── empreendimento-routes.ts
│   └── tests/
├── client/                     # Interface React
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/             # Componentes shadcn/ui
│   │   │   ├── empreendimento-form.tsx
│   │   │   ├── empreendimento-table.tsx
│   │   │   └── delete-dialog.tsx
│   │   ├── hooks/              # Custom hooks
│   │   ├── lib/                # Utilitários e API client
│   │   └── types/              # Tipos TypeScript
│   └── index.html
└── README.md
```

### Arquitetura (Clean Architecture)

O back-end segue os princípios de Clean Architecture com separação em camadas:

- **Domain** — entidade `Empreendimento`, schemas de validação e interface do repositório. Sem dependências externas.
- **Application** — `EmpreendimentoService` com as regras de negócio. Depende apenas do domain.
- **Infrastructure** — implementação do repositório com Drizzle ORM e conexão com PostgreSQL.
- **Interface** — rotas Express que recebem requisições HTTP e delegam ao serviço.

A inversão de dependência ocorre via interface `EmpreendimentoRepository` definida no domain e implementada na infrastructure.

## Pré-requisitos

- [Node.js](https://nodejs.org/) 18+
- [Docker](https://www.docker.com/) e Docker Compose

## Como Executar

### 1. Clonar o repositório

```bash
git clone <URL_DO_REPOSITORIO>
cd empreendorismosc
```

### 2. Subir o banco de dados

```bash
docker compose up -d
```

Isso inicia o PostgreSQL na porta `5432` com:
- Usuário: `empreendedorismo`
- Senha: `empreendedorismo`
- Banco: `empreendedorismo`

### 3. Configurar e iniciar o servidor

```bash
cd server
npm install
npm run db:push    # Cria as tabelas no banco
npm run dev        # Inicia na porta 3000
```

### 4. Configurar e iniciar o cliente

Em outro terminal:

```bash
cd client
npm install
npm run dev        # Inicia na porta 5173
```

### 5. Acessar a aplicação

Abra [http://localhost:5173](http://localhost:5173) no navegador.

## API REST

| Método | Rota                        | Descrição               |
| ------ | --------------------------- | ----------------------- |
| GET    | `/api/empreendimentos`      | Listar todos            |
| GET    | `/api/empreendimentos/:id`  | Buscar por ID           |
| POST   | `/api/empreendimentos`      | Criar novo              |
| PUT    | `/api/empreendimentos/:id`  | Atualizar               |
| DELETE | `/api/empreendimentos/:id`  | Remover                 |

### Campos do Empreendimento

| Campo          | Tipo   | Obrigatório | Valores                                                    |
| -------------- | ------ | ----------- | ---------------------------------------------------------- |
| nome           | string | Sim         | Nome do empreendimento                                     |
| empreendedor   | string | Sim         | Nome do(a) empreendedor(a)                                 |
| municipio      | string | Sim         | Município de Santa Catarina                                |
| segmento       | string | Sim         | `tecnologia`, `comercio`, `industria`, `servicos`, `agronegocio` |
| contato        | string | Sim         | E-mail ou outro contato                                    |
| status         | string | Não         | `ativo` (padrão) ou `inativo`                              |

## Testes

```bash
# Testes do servidor
cd server && npm test

# Testes do cliente
cd client && npm test
```

## Variáveis de Ambiente

Arquivo `.env` no diretório `server/`:

```
DATABASE_URL=postgresql://empreendedorismo:empreendedorismo@localhost:5432/empreendedorismo
PORT=3000
CLIENT_URL=http://localhost:5173
```

O `CLIENT_URL` é utilizado na configuração de CORS para permitir requisições do front-end.
