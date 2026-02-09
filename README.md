# Sistema de Gerenciamento de Contatos - API REST - Desafio Unimed

API REST desenvolvida para o desafio técnico da Unimed, focada no gerenciamento de contatos com arquitetura DDD (Domain-Driven Design), utilizando Node.js, TypeScript, PostgreSQL e Docker.

## Sobre o Projeto

Este projeto foi desenvolvido seguindo os princípios de **Domain-Driven Design (DDD)** e **Clean Architecture**, demonstrando conhecimentos avançados em desenvolvimento backend com TypeScript, Express, TypeORM e PostgreSQL.

O sistema permite realizar operações completas de gerenciamento de contatos, incluindo:

- **Autenticação passwordless** com código via email e JWT
- Cadastro com validação de celular único
- Listagem e busca de contatos (ativos, inativos, favoritos)
- Atualização de informações
- Inativação e reativação de contatos
- Marcação de contatos como favoritos
- **Documentação automática via Swagger**

## Requisitos Atendidos

✅ Autenticação passwordless com JWT  
✅ Envio de código de verificação por email  
✅ Tela de Cadastro de Contatos com validação de celular duplicado  
✅ Tela de Consulta de Contatos (filtros: ativos, inativos, favoritos)  
✅ Atualização, Inativação e Reativação de Contatos  
✅ Sistema de Favoritos  
✅ Comunicação via API REST  
✅ Backend em Node.js  
✅ Estrutura organizada com DDD  
✅ Testes Unitários  
✅ Documentação Swagger completa  
✅ Banco de dados PostgreSQL em container Docker

## Tecnologias Utilizadas

### Backend

- **Node.js** - Ambiente de execução JavaScript
- **TypeScript** - Superset JavaScript com tipagem estática
- **Express 5** - Framework web minimalista
- **TypeORM** - ORM para TypeScript e JavaScript
- **PostgreSQL** - Banco de dados relacional
- **Docker** - Containerização do banco de dados

### Segurança e Validação

- **JWT (jsonwebtoken)** - Autenticação via tokens JWT
- **Helmet** - Proteção contra vulnerabilidades web comuns
- **CORS** - Configuração de CORS para API
- **Validator** - Biblioteca de validação (e-mail, strings, etc.)
- **express-async-errors** - Tratamento de erros assíncronos

### Email e Notificações

- **Nodemailer** - Envio de emails de verificação

### Documentação

- **Swagger UI Express** - Interface de documentação da API
- **Swagger JSDoc** - Geração automática de documentação

### Testes

- **Jest** - Framework de testes
- **ts-jest** - Preset Jest para TypeScript

### Desenvolvimento

- **ts-node-dev** - Execução TypeScript com hot reload
- **ESLint** - Linter para qualidade de código
- **Prettier** - Formatação automática de código

## Estrutura do Projeto (DDD)

```
Projeto Unimed/
├── src/
│   ├── domain/                          # Camada de Domínio (regras de negócio)
│   │   ├── auth/
│   │   │   ├── entities/
│   │   │   │   └── VerificationCode.ts # Entidade de código de verificação
│   │   │   └── repositories/
│   │   │       └── IVerificationCodeRepository.ts
│   │   └── contato/
│   │       ├── entities/
│   │       │   └── Contato.ts          # Entidade de domínio
│   │       ├── repositories/
│   │       │   └── IContatoRepository.ts # Interface do repositório
│   │       └── services/
│   │           └── ContatoValidationService.ts # Serviços de validação
│   │
│   ├── application/                     # Camada de Aplicação (casos de uso)
│   │   ├── dtos/
│   │   │   ├── AuthDTO.ts              # DTOs de autenticação
│   │   │   └── ContatoDTO.ts           # Data Transfer Objects
│   │   └── use-cases/
│   │       ├── SendVerificationCodeUseCase.ts
│   │       ├── VerifyCodeUseCase.ts
│   │       ├── CreateContatoUseCase.ts
│   │       ├── UpdateContatoUseCase.ts
│   │       ├── InactiveContatoUseCase.ts
│   │       ├── ReativarContatoUseCase.ts
│   │       ├── ToggleFavoritoUseCase.ts
│   │       ├── GetContatoByIdUseCase.ts
│   │       ├── ListContatosUseCase.ts
│   │       └── __tests__/              # Testes unitários
│   │
│   ├── infrastructure/                  # Camada de Infraestrutura
│   │   ├── database/
│   │   │   ├── config/
│   │   │   │   └── database.ts         # Configuração TypeORM
│   │   │   ├── entities/
│   │   │   │   ├── ContatoEntity.ts    # Entidade do ORM
│   │   │   │   └── VerificationCodeEntity.ts
│   │   │   └── repositories/
│   │   │       ├── ContatoRepository.ts
│   │   │       └── VerificationCodeRepository.ts
│   │   ├── http/
│   │   │   ├── config/
│   │   │   │   └── swagger.ts          # Configuração Swagger
│   │   │   ├── controllers/
│   │   │   │   ├── AuthController.ts
│   │   │   │   └── ContatoController.ts
│   │   │   ├── routes/
│   │   │   │   ├── auth.routes.ts
│   │   │   │   └── contato.routes.ts
│   │   │   └── middlewares/
│   │   │       ├── AuthMiddleware.ts
│   │   │       ├── asyncHandler.ts
│   │   │       └── errorHandler.ts
│   │   └── services/
│   │       ├── EmailService.ts         # Serviço de envio de email
│   │       └── JwtService.ts           # Serviço de JWT
│   │
│   ├── shared/                          # Código compartilhado
│   │   └── errors/
│   │       ├── AppError.ts
│   │       ├── AuthenticationError.ts
│   │       ├── UnauthorizedError.ts
│   │       ├── ValidationError.ts
│   │       └── NotFoundError.ts
│   │
│   ├── app.ts                           # Configuração do Express
│   └── server.ts                        # Inicialização do servidor
│
├── docker-compose.yml                   # Configuração Docker
├── init.sql                             # Script de inicialização do banco
├── jest.config.js                       # Configuração do Jest
├── .env                                 # Variáveis de ambiente
├── package.json
└── tsconfig.json
```

## Arquitetura DDD

### Camadas

#### 1. **Domain Layer (Domínio)**

- Contém as regras de negócio puras
- Entidades, Value Objects, Interfaces de Repositórios
- Independente de frameworks e tecnologias

#### 2. **Application Layer (Aplicação)**

- Casos de uso (Use Cases)
- Orquestração da lógica de negócio
- DTOs (Data Transfer Objects)

#### 3. **Infrastructure Layer (Infraestrutura)**

- Implementações técnicas (banco de dados, HTTP, etc.)
- Repositórios concretos
- Controllers, Routes, Middlewares

#### 4. **Shared Layer (Compartilhado)**

- Código comum entre camadas
- Tratamento de erros
- Utilitários

## Banco de Dados

### Schema: `desafio`

### Tabela: `contato`

| Campo               | Tipo         | Descrição                      |
| ------------------- | ------------ | ------------------------------ |
| contato_id          | SERIAL       | Chave primária (autoincrement) |
| contato_nome        | VARCHAR(100) | Nome do contato (obrigatório)  |
| contato_email       | VARCHAR(255) | E-mail (obrigatório/validado)  |
| contato_celular     | VARCHAR(11)  | Celular (obrigatório/único)    |
| contato_telefone    | VARCHAR(10)  | Telefone fixo (opcional)       |
| contato_sn_favorito | CHAR(1)      | Favorito (S/N) - padrão N      |
| contato_sn_ativo    | CHAR(1)      | Ativo (S/N) - padrão S         |
| contato_dh_cad      | TIMESTAMP    | Data/hora de criação (auto)    |

## 🔌 Endpoints da API

### Base URL: `http://localhost:3333`

**Documentação Swagger**: `http://localhost:3333/api-docs`

### Autenticação

| Método | Endpoint                | Descrição                             | Auth |
| ------ | ----------------------- | ------------------------------------- | ---- |
| POST   | `/api/auth/send-code`   | Envia código de verificação por email | Não  |
| POST   | `/api/auth/verify-code` | Verifica código e retorna token JWT   | Não  |

### Contatos (Requer Autenticação)

| Método | Endpoint                             | Descrição                      |
| ------ | ------------------------------------ | ------------------------------ |
| GET    | `/api/contatos`                      | Lista todos os contatos ativos |
| GET    | `/api/contatos?apenasAtivos=true`    | Lista apenas ativos            |
| GET    | `/api/contatos?apenasInativos=true`  | Lista apenas inativos          |
| GET    | `/api/contatos?apenasFavoritos=true` | Lista apenas favoritos         |
| GET    | `/api/contatos/:id`                  | Busca contato por ID           |
| POST   | `/api/contatos`                      | Cria novo contato              |
| PUT    | `/api/contatos/:id`                  | Atualiza contato               |
| PATCH  | `/api/contatos/:id/inativar`         | Inativa contato                |
| PATCH  | `/api/contatos/:id/reativar`         | Reativa contato inativo        |
| PATCH  | `/api/contatos/:id/favorito`         | Marca/desmarca favorito        |

### Utilitários

| Método | Endpoint  | Descrição           | Auth |
| ------ | --------- | ------------------- | ---- |
| GET    | `/health` | Health check da API | Não  |

### Exemplos de Requisições

#### Fluxo de Autenticação

**1. Solicitar Código**

```bash
POST /api/auth/send-code
Content-Type: application/json

{
  "email": "seu@email.com"
}
```

**2. Verificar Código**

```bash
POST /api/auth/verify-code
Content-Type: application/json

{
  "email": "seu@email.com",
  "code": "123456"
}

# Resposta:
{
  "success": true,
  "message": "Login realizado com sucesso",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "email": "seu@email.com"
  }
}
```

**3. Usar o Token nas Requisições**

```bash
Authorization: Bearer {seu-token-jwt}
```

#### Gerenciamento de Contatos

**POST /api/contatos (Criar Contato)**

```bash
POST /api/contatos
Authorization: Bearer {token}
Content-Type: application/json

{
  "nome": "João Silva",
  "email": "joao@email.com",
  "celular": "11987654321",
  "telefone": "1133334444"
}
```

**PUT /api/contatos/:id (Atualizar)**

```bash
PUT /api/contatos/1
Authorization: Bearer {token}
Content-Type: application/json

{
  "nome": "João Silva Santos",
  "email": "joao.santos@email.com",
  "telefone": "1133335555"
}
```

**PATCH /api/contatos/:id/favorito (Favoritar)**

```bash
PATCH /api/contatos/1/favorito
Authorization: Bearer {token}
Content-Type: application/json

{
  "favorito": true
}
```

**PATCH /api/contatos/:id/reativar (Reativar)**

```bash
PATCH /api/contatos/1/reativar
Authorization: Bearer {token}
```

### Padrão de Resposta

#### Sucesso

```json
{
  "success": true,
  "message": "Contato criado com sucesso",
  "data": {
    "id": 1,
    "nome": "João Silva",
    "email": "joao@email.com",
    "celular": "11987654321",
    "telefone": "1133334444",
    "favorito": false,
    "ativo": true,
    "criadoEm": "2026-02-06T10:30:00.000Z"
  }
}
```

#### Erro

```json
{
  "success": false,
  "message": "Dados inválidos",
  "errors": [
    {
      "field": "email",
      "message": "Email inválido."
    }
  ]
}
```

## Instalação e Configuração

### Pré-requisitos

- Node.js (versão 18 ou superior)
- Docker e Docker Compose
- NPM ou Yarn

### Passo a Passo

1. **Clone o repositório**

```bash
cd "Projeto Unimed"
```

2. **Configure as variáveis de ambiente**

Crie/edite o arquivo `.env`:

```env
# Server
PORT=3333
NODE_ENV=development
API_URL=http://localhost:3333

# PostgreSQL
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=postgres
DB_SCHEMA=desafio

# JWT
JWT_SECRET=your-secret-key-change-in-production

# Email (Nodemailer - Gmail)
EMAIL_USER=seu-email@gmail.com
EMAIL_PASSWORD=sua-senha-de-app
```

3. **Suba o banco de dados PostgreSQL**

```bash
docker-compose up -d
```

4. **Instale as dependências**

```bash
npm install
```

5. **Configure o envio de emails (Gmail)**

Para o sistema de autenticação funcionar, você precisa configurar uma conta Gmail:

- Acesse sua conta Google
- Ative a verificação em duas etapas
- Gere uma "Senha de app" em: https://myaccount.google.com/apppasswords
- Use essa senha no arquivo `.env` no campo `EMAIL_PASSWORD`

6. **Execute em modo desenvolvimento**

```bash
npm run dev
```

7. **Acesse a API**

```
Health Check: http://localhost:3333/health
Documentação Swagger: http://localhost:3333/api-docs
API Base: http://localhost:3333/api
```

### Scripts Disponíveis

```bash
npm run dev          # Inicia servidor em desenvolvimento com hot reload
npm run build        # Compila TypeScript para JavaScript (pasta dist/)
npm start            # Executa versão compilada (produção)
npm test             # Executa testes unitários
npm run test:watch   # Executa testes em modo watch
```

## Testes

O projeto possui cobertura de testes unitários para:

- ✅ Use Cases (Casos de Uso)
- ✅ Serviços de Validação
- ✅ Entidades de Domínio

### Executar testes

```bash
npm test
```

### Executar com cobertura

```bash
npm test -- --coverage
```

## Como Testar a API

### Opção 1: Swagger UI (Recomendado)

1. Acesse: `http://localhost:3333/api-docs`
2. Expanda a seção **Auth**
3. Teste `/api/auth/send-code` com seu email
4. Verifique seu email e copie o código
5. Teste `/api/auth/verify-code` e copie o token JWT
6. Clique em **Authorize** (cadeado no topo) e cole o token
7. Agora você pode testar todos os endpoints de contatos!

### Opção 2: cURL

```bash
# 1. Solicitar código
curl -X POST http://localhost:3333/api/auth/send-code \
  -H "Content-Type: application/json" \
  -d '{"email":"seu@email.com"}'

# 2. Verificar código (substitua o código recebido)
curl -X POST http://localhost:3333/api/auth/verify-code \
  -H "Content-Type: application/json" \
  -d '{"email":"seu@email.com","code":"123456"}'

# 3. Criar contato (substitua SEU_TOKEN)
curl -X POST http://localhost:3333/api/contatos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_TOKEN" \
  -d '{
    "nome": "João Silva",
    "email": "joao@email.com",
    "celular": "11987654321",
    "telefone": "1133334444"
  }'

# 4. Listar contatos
curl -X GET http://localhost:3333/api/contatos \
  -H "Authorization: Bearer SEU_TOKEN"
```

## Validações Implementadas

### Nome

- Obrigatório
- Mínimo 2 caracteres
- Máximo 100 caracteres

### Email

- Obrigatório
- Formato válido de e-mail
- Máximo 255 caracteres

### Celular

- Obrigatório
- Exatamente 11 dígitos (DDD + número)
- Único no sistema (não permite duplicados)

### Telefone

- Opcional
- Se informado, deve ter 10 dígitos (DDD + número)

## Princípios Aplicados

- ✅ **DDD (Domain-Driven Design)** - Foco no domínio do negócio
- ✅ **Clean Architecture** - Separação de camadas e responsabilidades
- ✅ **SOLID** - Princípios de design orientado a objetos
- ✅ **Repository Pattern** - Abstração da camada de dados
- ✅ **Use Cases** - Casos de uso isolados e testáveis
- ✅ **Dependency Injection** - Inversão de dependências
- ✅ **Error Handling** - Tratamento centralizado de erros
- ✅ **TypeScript** - Tipagem forte e segurança de tipos

## � Recursos de Segurança

### Autenticação e Autorização

- **JWT (JSON Web Tokens)**: Autenticação stateless com tokens seguros
- **Passwordless Authentication**: Autenticação sem senha, mais segura
- **Token Expiration**: Tokens expiram em 24 horas
- **Código de uso único**: Códigos de verificação só podem ser usados uma vez
- **Middleware de autenticação**: Protege todas as rotas de contatos

### Proteção da API

- **Helmet**: Headers de segurança HTTP (XSS, MIME sniffing, etc.)
- **CORS**: Controle de origem cruzada configurado
- **Content Security Policy**: CSP configurada para o Swagger
- **Input Validation**: Validação rigorosa de todos os dados de entrada
- **SQL Injection Protection**: TypeORM parametriza queries automaticamente

### Boas Práticas

- **Senhas de app**: Uso de senhas de aplicativo para Gmail
- **Variáveis de ambiente**: Credenciais nunca no código
- **Error Handling**: Tratamento centralizado sem expor detalhes sensíveis
- **TypeScript**: Tipagem forte previne erros em tempo de desenvolvimento

## Docker

### Comandos úteis

```bash
# Subir containers
docker-compose up -d

# Ver logs
docker-compose logs -f

# Parar containers
docker-compose down

# Parar e remover volumes
docker-compose down -v
```

## Troubleshooting

### Email não está sendo enviado

- Verifique se configurou a "Senha de app" do Gmail corretamente
- Confirme se a verificação em duas etapas está ativa
- Verifique as variáveis `EMAIL_USER` e `EMAIL_PASSWORD` no `.env`
- Logs de envio aparecem no console do servidor

### Erro de CSP no Swagger

Se você ver erros de Content Security Policy no console do Swagger:

- Verifique se o helmet está configurado corretamente no `app.ts`
- A configuração deve incluir `connectSrc` permitindo `localhost:3333`

### Token JWT inválido

- Tokens expiram em 24 horas
- Verifique se está incluindo o prefixo "Bearer " antes do token
- Exemplo: `Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

### Banco de dados não conecta

```bash
# Verifique se o container está rodando
docker ps

# Se não estiver, suba novamente
docker-compose up -d

# Veja os logs do PostgreSQL
docker-compose logs postgres
```

## Regras de Negócio

### Autenticação

1. **Passwordless**: Sistema de autenticação sem senha, usando código de 6 dígitos
2. **Código temporário**: Códigos expiram em 10 minutos
3. **Uso único**: Cada código só pode ser usado uma vez
4. **Token JWT**: Gerado após verificação, válido por 24 horas

### Contatos

1. **Celular único**: Não é permitido cadastrar dois contatos com o mesmo número de celular
2. **Contatos inativos**: Contatos podem ser inativados e reativados, mas não excluídos fisicamente
3. **Favoritos**: Apenas contatos ativos podem ser favoritos
4. **Validação em múltiplas camadas**: Validações no domínio e na aplicação
5. **Filtros múltiplos**: Listar contatos ativos, inativos ou favoritos

## Status do Projeto

**Concluído** - Todos os requisitos implementados

### Funcionalidades Implementadas

- [x] Autenticação passwordless com JWT
- [x] Envio de código por email (Nodemailer)
- [x] CRUD completo de contatos
- [x] Validação de celular único
- [x] Sistema de favoritos
- [x] Inativação e reativação de contatos
- [x] Filtros de busca (ativos, inativos, favoritos)
- [x] API REST completa com documentação Swagger
- [x] Arquitetura DDD
- [x] Testes unitários
- [x] PostgreSQL com Docker
- [x] Tratamento de erros
- [x] Middleware de autenticação
- [x] Documentação completa

## Desenvolvedor

Projeto desenvolvido como parte do desafio técnico da **Unimed**.

---

**Tecnologias**: Node.js | TypeScript | Express | PostgreSQL | TypeORM | Docker | Jest | JWT | Swagger | Nodemailer | DDD  
**Status**: Concluído
