import { IVerificationCodeRepository } from "../../domain/auth/repositories/IVerificationCodeRepository";
import { EmailService } from "../../infrastructure/services/EmailService";
import { SendCodeRequestDTO, SendCodeResponseDTO } from "../dtos/AuthDTO";
import { ValidationError } from "../../shared/errors/ValidationError";

export class SendVerificationCodeUseCase {
  constructor(
    private verificationCodeRepository: IVerificationCodeRepository,
    private emailService: EmailService,
  ) {}

  async execute(data: SendCodeRequestDTO): Promise<SendCodeResponseDTO> {
    const { email } = data;

    // Validação básica do email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new ValidationError("Dados inválidos", [
        { field: "email", message: "Email inválido" },
      ]);
    }
    // Invalida códigos antigos
    await this.verificationCodeRepository.invalidateOldCodes(email);

    // Gerar código de verificação
    const code = Math.floor(100000 + Math.random() * 900000).toString();

    // Codigo expira em 10 minutos
    const expiredAt = new Date();
    expiredAt.setMinutes(expiredAt.getMinutes() + 10);

    // Salvar código no banco
    await this.verificationCodeRepository.create(email, code, expiredAt);

    // Enviar email com o código
    await this.emailService.sendVerificationCode(email, code);

    return {
      success: true,
      message: "Código de verificação enviado com sucesso.",
    };
  }
}
