# SQUAD 1 — CORE ENGINE & AUTH 🛡️

Bem-vindo à base central do ERP Modular. Este repositório contém a fundação de identidade, autenticação e autorização para todo o ecossistema.

## 🚀 Visão Geral do Projeto
O Squad 1 é responsável por fornecer uma API robusta e segura que gerencia:
- Autenticação via JWT (Login / Registro / Sessão)
- Autorização baseada em papéis (RBAC) com permissões granulares
- Gerenciamento de Ciclo de Vida de Usuário (CRUD, Status)
- Padronização de respostas e documentação centralizada

Esta aplicação foi construída com foco em **segurança, modularidade e escalabilidade**, utilizando as melhores práticas do ecossistema NestJS.

---

## 🛠️ Stack Tecnológica
- **Framework**: [NestJS](https://nestjs.com/) (Modular Architecture)
- **Linguagem**: [TypeScript](https://www.typescriptlang.org/)
- **Banco de Dados**: [PostgreSQL](https://www.postgresql.org/)
- **ORM**: [Prisma](https://www.prisma.io/)
- **Segurança**: [Passport.js](https://www.passportjs.org/), JWT, Bcrypt
- **Documentação**: [Swagger / OpenAPI 3](https://swagger.io/)
- **Infra**: [Docker](https://www.docker.com/) & Docker Compose

---

## ⚙️ Instalação e Execução Local

### Pré-requisitos
- Node.js (v20+)
- Docker e Docker Compose
- NPM ou Yarn

### 1. Clonar e Instalar
```bash
git clone <url-do-repositorio>
cd squad1-core
npm install
```

### 2. Configurar Variáveis de Ambiente
Copie o arquivo de exemplo e ajuste se necessário:
```bash
cp .env.example .env
```
_Nota: O `.env` padrão já está configurado para funcionar com o Docker Compose local._

### 3. Subir o Banco de Dados (Docker)
```bash
docker-compose up -d db
```

### 4. Executar Migrations e Seed
```bash
npx prisma migrate dev --name init
npx prisma db seed
```

### 5. Rodar a Aplicação
```bash
# Desenvolvimento (com hot-reload)
npm run start:dev

# Produção
npm run build
npm run start:prod
```

### 6. Acessar Documentação
Acesse o Swagger UI em:
🔗 [http://localhost:3000/api/docs](http://localhost:3000/api/docs)

---

## 🔐 Autenticação e RBAC

### Usuário Admin Inicial
- **Email**: `admin@startup.local`
- **Senha**: `Admin@123456`

### Como integrar com outros Squads
1. **Autenticar**: Envie as credenciais para `POST /v1/auth/login`.
2. **Usar Token**: Inclua o `access_token` no header `Authorization: Bearer <token>` em todas as requisições protegidas.
3. **Validar Permissões**: Verifique os códigos de permissão retornados em `GET /v1/auth/me`.

### Exemplos de Permissões
- `users.read`, `users.create`, `users.update`, `users.disable`
- `roles.read`, `roles.create`, `roles.assign`
- `permissions.read`, `permissions.create`
- `finance.read`, `finance.write` (previstas para outros squads)

---

## 🏗️ Estrutura do Projeto
```text
src/
  ├── common/            # Filtros, Interceptors, Guards e Decoradores globais
  ├── config/            # Configurações de ambiente e globais
  ├── modules/           # Módulos de negócio (Auth, Users, Roles, etc.)
  ├── prisma/            # Serviço e configuração do Prisma ORM
  └── main.ts            # Entrypoint da aplicação
```

---

## 🧪 Testes
```bash
# Unitários
npm run test

# E2E
npm run test:e2e
```

## 📄 Roadmap Futuro
- [ ] Implementação de Refresh Tokens
- [ ] Integração com Redis para Revogação de Tokens
- [ ] Auditoria de Logs de Acesso
- [ ] Multi-fator de Autenticação (2FA)

---
**Squad 1 — Engineering Team**
_ERP Modular Cloud-Native Project_
