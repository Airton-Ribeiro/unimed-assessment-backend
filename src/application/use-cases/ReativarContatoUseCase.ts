import { IContatoRepository } from "../../domain/contato/repositories/IContatoRepository";
import { NotFoundError } from "../../shared/errors/NotFoundError";

export class ReativarContatoUseCase {
  constructor(private contatoRepository: IContatoRepository) {}

  async execute(id: number): Promise<void> {
    // Buscar Contato
    const contato = await this.contatoRepository.findById(id);
    if (!contato) {
      throw new NotFoundError("Contato não encontrado.");
    }

    // Reativar contato
    contato.ativar();

    // Salvar no repositório
    await this.contatoRepository.update(contato);
  }
}
