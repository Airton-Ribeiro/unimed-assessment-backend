import { IContatoRepository } from "../../domain/contato/repositories/IContatoRepository";
import { ContatoResponseDTO } from "../dtos/ContatoDTO";
import { NotFoundError } from "../../shared/errors/NotFoundError";

export class ToggleFavoritoUseCase {
  constructor(private contatoRepository: IContatoRepository) {}

  async execute(id: number, favorito: boolean): Promise<ContatoResponseDTO> {
    const contato = await this.contatoRepository.findById(id);
    if (!contato) {
      throw new NotFoundError("Contato não encontrado.");
    }

    if (favorito) {
      contato.marcarComoFavorito();
    } else {
      contato.desmarcarComoFavorito();
    }

    await this.contatoRepository.update(contato);

    return {
      id: contato.id,
      nome: contato.nome,
      email: contato.email,
      celular: contato.celular,
      telefone: contato.telefone,
      favorito: contato.favorito,
      ativo: contato.ativo,
      criadoEm: contato.criadoEm,
    };
  }
}
