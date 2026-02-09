export interface CreateContatoDTO {
  nome: string;
  email: string;
  celular: string;
  telefone?: string;
}

export interface UpdateContatoDTO {
  nome?: string;
  email?: string;
  telefone?: string;
}

export interface ContatoResponseDTO {
  id: number;
  nome: string;
  email: string;
  celular: string;
  telefone: string | null;
  favorito: boolean;
  ativo: boolean;
  criadoEm: Date;
}
