export class Contato {
  private constructor(
    public readonly id: number,
    public nome: string,
    public email: string,
    public celular: string,
    public telefone: string | null,
    public favorito: boolean,
    public ativo: boolean,
    public criadoEm: Date,
  ) {}

  static create(
    nome: string,
    email: string,
    celular: string,
    telefone: string | null,
  ): Contato {
    return new Contato(
      0,
      nome,
      email,
      celular,
      telefone,
      false,
      true,
      new Date(),
    );
  }

  static reconstitute(
    id: number,
    nome: string,
    email: string,
    celular: string,
    telefone: string | null,
    favorito: boolean,
    ativo: boolean,
    criadoEm: Date,
  ): Contato {
    return new Contato(
      id,
      nome,
      email,
      celular,
      telefone,
      favorito,
      ativo,
      criadoEm,
    );
  }
  marcarComoFavorito(): void {
    this.favorito = true;
  }

  desmarcarComoFavorito(): void {
    this.favorito = false;
  }

  inativar(): void {
    this.ativo = false;
  }

  ativar(): void {
    this.ativo = true;
  }

  atualizar(dados: {
    nome?: string;
    email?: string;
    telefone?: string | null;
  }): void {
    if (dados.nome) this.nome = dados.nome;
    if (dados.email) this.email = dados.email;
    if (dados.telefone !== undefined) this.telefone = dados.telefone;
  }
}
