-- Criar schema
CREATE SCHEMA IF NOT EXISTS desafio;

-- Criar tabela contato
CREATE TABLE IF NOT EXISTS desafio.contato (
   contato_id SERIAL PRIMARY KEY,
   contato_nome VARCHAR(100) NOT NULL,
   contato_email VARCHAR(255) NOT NULL,
   contato_celular VARCHAR(11) NOT NULL UNIQUE,
   contato_telefone VARCHAR(10),
   contato_sn_favorito CHAR(1) DEFAULT 'N' CHECK (contato_sn_favorito IN ('S', 'N')),
   contato_sn_ativo CHAR(1) DEFAULT 'S' CHECK (contato_sn_ativo IN ('S', 'N')),
   contato_dh_cad TIMESTAMP WITHOUT TIME ZONE DEFAULT NOW()
);

-- Criar tabela verification_codes para autenticação
CREATE TABLE IF NOT EXISTS desafio.verification_codes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) NOT NULL,
  code VARCHAR(6) NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  used BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Criar índices para contato
CREATE INDEX IF NOT EXISTS idx_contato_celular ON desafio.contato(contato_celular);
CREATE INDEX IF NOT EXISTS idx_contato_ativo ON desafio.contato(contato_sn_ativo);
CREATE INDEX IF NOT EXISTS idx_contato_favorito ON desafio.contato(contato_sn_favorito);

-- Criar índices para verification_codes
CREATE INDEX IF NOT EXISTS idx_verification_email_code ON desafio.verification_codes(email, code);
CREATE INDEX IF NOT EXISTS idx_verification_created_at ON desafio.verification_codes(created_at);