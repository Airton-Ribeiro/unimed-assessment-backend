import { IContatoRepository } from "../../domain/contato/repositories/IContatoRepository";
import { ContatoValidationService } from "../../domain/contato/services/ContatoValidationService";
import { UpdateContatoDTO, ContatoResponseDTO } from "../dtos/ContatoDTO";
import { ValidationError } from "../../shared/errors/ValidationError";
import { NotFoundError } from "../../shared/errors/NotFoundError";
import { Contato } from "../../domain/contato/entities/Contato";

export class UpdateContatoUseCase {
  constructor(private contatoRepository: IContatoRepository) {}

  async execute(
    id: number,
    data: UpdateContatoDTO,
  ): Promise<ContatoResponseDTO> {
    // Buscar contato
    const contato = await this.contatoRepository.findById(id);
    if (!contato) {
      throw new NotFoundError("Contato não encontrado");
    }

    // Validar apenas os campos que estão sendo atualizados
    const validationErrors = ContatoValidationService.validate({
      nome: data.nome !== undefined ? data.nome : contato.nome,
      email: data.email !== undefined ? data.email : contato.email,
      celular: contato.celular,
      telefone: data.telefone !== undefined ? data.telefone : contato.telefone,
    });

    if (validationErrors.length > 0) {
      throw new ValidationError("Dados inválidos", validationErrors);
    }

    // Atualizar contato
    const dadosAtualizacao: {
      nome?: string;
      email?: string;
      telefone?: string | null;
    } = {};

    if (data.nome) dadosAtualizacao.nome = data.nome;
    if (data.email) dadosAtualizacao.email = data.email;
    if (data.telefone !== undefined) {
      dadosAtualizacao.telefone = ContatoValidationService.sanitizeTelefone(
        data.telefone,
      );
    }

    contato.atualizar(dadosAtualizacao);

    // Salvar no repositório
    await this.contatoRepository.update(contato);

    return this.toResponseDTO(contato);
  }

  private toResponseDTO(contato: Contato): ContatoResponseDTO {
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
