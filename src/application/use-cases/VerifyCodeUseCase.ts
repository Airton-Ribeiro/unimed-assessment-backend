// src/application/use-cases/VerifyCodeUseCase.ts
import { IVerificationCodeRepository } from "../../domain/auth/repositories/IVerificationCodeRepository";
import { VerifyCodeRequestDTO, VerifyCodeResponseDTO } from "../dtos/AuthDTO";
import { ValidationError } from "../../shared/errors/ValidationError";
import { AuthenticationError } from "../../shared/errors/AuthenticationError";
import { JwtService } from "../../infrastructure/services/JwtService";

export class VerifyCodeUseCase {
  constructor(
    private verificationCodeRepository: IVerificationCodeRepository,
    private jwtService: JwtService,
  ) {}

  async execute(data: VerifyCodeRequestDTO): Promise<VerifyCodeResponseDTO> {
    const { email, code } = data;

    if (!email || !code) {
      throw new ValidationError("Dados inválidos", [
        {
          field: email ? "code" : "email",
          message: `${email ? "Código" : "Email"} é obrigatório`,
        },
      ]);
    }

    // Buscar código
    const verificationCode =
      await this.verificationCodeRepository.findByEmailAndCode(email, code);

    if (!verificationCode) {
      throw new AuthenticationError("Código inválido ou não encontrado");
    }

    // Validar código
    if (!verificationCode.isValid()) {
      throw new AuthenticationError("Código expirado ou já utilizado");
    }

    // Marcar como usado
    verificationCode.markAsUsed();

    // Gerar JWT token
    const token = this.jwtService.generateToken(email);

    return {
      success: true,
      message: "Login realizado com sucesso",
      email,
      token,
    };
  }
}
