import { IContatoRepository } from "../../domain/contato/repositories/IContatoRepository";
import { ContatoResponseDTO } from "../dtos/ContatoDTO";

export class ListContatosUseCase {
  constructor(private contatoRepository: IContatoRepository) {}

  async execute(filtros?: {
    apenasAtivos?: boolean;
    apenasFavoritos?: boolean;
    apenasInativos?: boolean;
  }): Promise<ContatoResponseDTO[]> {
    let contatos;
    if (filtros?.apenasInativos) {
      contatos = await this.contatoRepository.findByInactive();
    } else if (filtros?.apenasFavoritos) {
      contatos = await this.contatoRepository.findFavoritos();
    } else {
      contatos = await this.contatoRepository.findAll(filtros?.apenasAtivos);
    }

    return contatos.map((contato) => ({
      id: contato.id,
      nome: contato.nome,
      email: contato.email,
      celular: contato.celular,
      telefone: contato.telefone,
      favorito: contato.favorito,
      ativo: contato.ativo,
      criadoEm: contato.criadoEm,
    }));
  }
}
