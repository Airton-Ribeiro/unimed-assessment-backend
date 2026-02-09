import swaggerJsdoc from "swagger-jsdoc";
import { SwaggerOptions } from "swagger-ui-express";

const swaggerDefinition = {
  openapi: "3.0.0",
  info: {
    title: "API de Gerenciamento de Contatos - Unimed",
    version: "1.0.0",
    description: `
API REST desenvolvida para gerenciamento de contatos seguindo os princípios de DDD (Domain-Driven Design).

## Funcionalidades
- Cadastro de contatos com validação de celular único
- Listagem e busca de contatos
- Atualização de informações
- Inativação de contatos
- Sistema de favoritos

## Arquitetura
- Domain-Driven Design (DDD)
- Clean Architecture
- TypeORM com PostgreSQL
    `,
    contact: {
      name: "Desafio Técnico Unimed",
    },
  },
  servers: [
    {
      url: "http://localhost:3333",
      description: "Servidor de Desenvolvimento",
    },
  ],
  tags: [
    {
      name: "Health",
      description: "Health check da aplicação",
    },
    {
      name: "Auth",
      description: "Autenticação passwordless com código via email",
    },
    {
      name: "Contatos",
      description: "Endpoints para gerenciamento de contatos",
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
        description: "Insira o token JWT obtido após o login",
      },
    },
    schemas: {
      Contato: {
        type: "object",
        properties: {
          id: {
            type: "integer",
            description: "ID único do contato",
            example: 1,
          },
          nome: {
            type: "string",
            description: "Nome completo do contato",
            example: "João Silva",
            minLength: 2,
            maxLength: 100,
          },
          email: {
            type: "string",
            format: "email",
            description: "E-mail do contato",
            example: "joao@email.com",
            maxLength: 255,
          },
          celular: {
            type: "string",
            description: "Celular com DDD (11 dígitos)",
            example: "11987654321",
            pattern: "^[0-9]{11}$",
          },
          telefone: {
            type: "string",
            nullable: true,
            description: "Telefone fixo com DDD (10 dígitos) - Opcional",
            example: "1133334444",
            pattern: "^[0-9]{10}$",
          },
          favorito: {
            type: "boolean",
            description: "Indica se o contato é favorito",
            example: false,
          },
          ativo: {
            type: "boolean",
            description: "Indica se o contato está ativo",
            example: true,
          },
          criadoEm: {
            type: "string",
            format: "date-time",
            description: "Data e hora de criação do contato",
            example: "2026-02-06T10:30:00.000Z",
          },
        },
      },
      CreateContatoDTO: {
        type: "object",
        required: ["nome", "email", "celular"],
        properties: {
          nome: {
            type: "string",
            description: "Nome completo do contato",
            example: "João Silva",
            minLength: 2,
            maxLength: 100,
          },
          email: {
            type: "string",
            format: "email",
            description: "E-mail do contato",
            example: "joao@email.com",
            maxLength: 255,
          },
          celular: {
            type: "string",
            description: "Celular com DDD (11 dígitos)",
            example: "11987654321",
            pattern: "^[0-9]{11}$",
          },
          telefone: {
            type: "string",
            description: "Telefone fixo com DDD (10 dígitos) - Opcional",
            example: "1133334444",
            pattern: "^[0-9]{10}$",
          },
        },
      },
      UpdateContatoDTO: {
        type: "object",
        properties: {
          nome: {
            type: "string",
            description: "Nome completo do contato",
            example: "João Silva Santos",
            minLength: 2,
            maxLength: 100,
          },
          email: {
            type: "string",
            format: "email",
            description: "E-mail do contato",
            example: "joao.santos@email.com",
            maxLength: 255,
          },
          telefone: {
            type: "string",
            description: "Telefone fixo com DDD (10 dígitos)",
            example: "1133335555",
            pattern: "^[0-9]{10}$",
          },
        },
      },
      ToggleFavoritoDTO: {
        type: "object",
        required: ["favorito"],
        properties: {
          favorito: {
            type: "boolean",
            description: "Marcar/desmarcar como favorito",
            example: true,
          },
        },
      },
      SuccessResponse: {
        type: "object",
        properties: {
          success: {
            type: "boolean",
            example: true,
          },
          message: {
            type: "string",
            example: "Operação realizada com sucesso",
          },
          data: {
            oneOf: [
              { $ref: "#/components/schemas/Contato" },
              {
                type: "array",
                items: { $ref: "#/components/schemas/Contato" },
              },
            ],
          },
        },
      },
      ErrorResponse: {
        type: "object",
        properties: {
          success: {
            type: "boolean",
            example: false,
          },
          message: {
            type: "string",
            example: "Erro ao processar requisição",
          },
          errors: {
            type: "array",
            items: {
              type: "object",
              properties: {
                field: {
                  type: "string",
                  example: "email",
                },
                message: {
                  type: "string",
                  example: "Email inválido.",
                },
              },
            },
          },
        },
      },
      SendCodeRequest: {
        type: "object",
        required: ["email"],
        properties: {
          email: {
            type: "string",
            format: "email",
            description: "Email para envio do código de verificação",
            example: "usuario@email.com",
          },
        },
      },
      SendCodeResponse: {
        type: "object",
        properties: {
          success: {
            type: "boolean",
            example: true,
          },
          message: {
            type: "string",
            example: "Código de verificação enviado com sucesso.",
          },
        },
      },
      VerifyCodeRequest: {
        type: "object",
        required: ["email", "code"],
        properties: {
          email: {
            type: "string",
            format: "email",
            description: "Email usado para receber o código",
            example: "usuario@email.com",
          },
          code: {
            type: "string",
            description: "Código de 6 dígitos recebido por email",
            example: "123456",
            pattern: "^[0-9]{6}$",
          },
        },
      },
      VerifyCodeResponse: {
        type: "object",
        properties: {
          success: {
            type: "boolean",
            example: true,
          },
          message: {
            type: "string",
            example: "Login realizado com sucesso",
          },
          email: {
            type: "string",
            example: "usuario@email.com",
          },
          token: {
            type: "string",
            description: "Token JWT para autenticação",
            example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
          },
        },
      },
      UnauthorizedError: {
        type: "object",
        properties: {
          success: {
            type: "boolean",
            example: false,
          },
          message: {
            type: "string",
            example: "Token não fornecido",
          },
        },
      },
    },
  },
};

const options = {
  swaggerDefinition,
  apis: [
    "./src/infrastructure/http/routes/*.ts",
    "./src/infrastructure/http/controllers/*.ts",
    "./src/app.ts",
  ],
};

export const swaggerSpec = swaggerJsdoc(options);
