import { IContatoRepository } from "../../domain/contato/repositories/IContatoRepository";
import { Contato } from "../../domain/contato/entities/Contato";
import { ContatoValidationService } from "../../domain/contato/services/ContatoValidationService";
import { CreateContatoDTO, ContatoResponseDTO } from "../dtos/ContatoDTO";
import { ValidationError } from "../../shared/errors/ValidationError";

export class CreateContatoUseCase {
  constructor(private contatoRepository: IContatoRepository) {}

  async execute(data: CreateContatoDTO): Promise<ContatoResponseDTO> {
    // Validar dados
    const validationErrors = ContatoValidationService.validate(data);
    if (validationErrors.length > 0) {
      throw new ValidationError("Dados inválidos", validationErrors);
    }

    // Sanitizar celular
    const celularLimpo = ContatoValidationService.sanitizeCelular(data.celular);

    // Verificar se já existe contato com esse celular
    const contatoExistente =
      await this.contatoRepository.findByCelular(celularLimpo);
    if (contatoExistente) {
      throw new ValidationError(
        "Contato já cadastrado com este número de celular",
        [{ field: "celular", message: "Este celular já está cadastrado." }],
      );
    }

    // Criar contato
    const telefone = ContatoValidationService.sanitizeTelefone(
      data.telefone || null,
    );
    const contato = Contato.create(
      data.nome,
      data.email,
      celularLimpo,
      telefone,
    );

    // Salvar no repositório
    const contatoSalvo = await this.contatoRepository.save(contato);

    return this.toResponseDTO(contatoSalvo);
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
