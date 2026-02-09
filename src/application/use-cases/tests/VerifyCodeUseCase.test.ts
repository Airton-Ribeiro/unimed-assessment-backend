// src/application/use-cases/tests/VerifyCodeUseCase.test.ts
import { VerifyCodeUseCase } from "../VerifyCodeUseCase";
import { IVerificationCodeRepository } from "../../../domain/auth/repositories/IVerificationCodeRepository";
import { JwtService } from "../../../infrastructure/services/JwtService";
import { ValidationError } from "../../../shared/errors/ValidationError";
import { AuthenticationError } from "../../../shared/errors/AuthenticationError";
import { VerificationCode } from "../../../domain/auth/entities/VerificationCode";

describe("VerifyCodeUseCase", () => {
  let useCase: VerifyCodeUseCase;
  let mockRepository: jest.Mocked<IVerificationCodeRepository>;
  let mockJwtService: jest.Mocked<JwtService>;

  beforeEach(() => {
    mockRepository = {
      create: jest.fn(),
      findByEmailAndCode: jest.fn(),
      invalidateOldCodes: jest.fn(),
    };

    mockJwtService = {
      generateToken: jest.fn(),
      verifyToken: jest.fn(),
      decodeToken: jest.fn(),
    } as any;

    useCase = new VerifyCodeUseCase(mockRepository, mockJwtService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("Validação de Entrada", () => {
    it("deve lançar erro se email não for fornecido", async () => {
      await expect(
        useCase.execute({ email: "", code: "123456" }),
      ).rejects.toThrow(ValidationError);

      expect(mockRepository.findByEmailAndCode).not.toHaveBeenCalled();
    });

    it("deve lançar erro se código não for fornecido", async () => {
      await expect(
        useCase.execute({ email: "usuario@email.com", code: "" }),
      ).rejects.toThrow(ValidationError);

      expect(mockRepository.findByEmailAndCode).not.toHaveBeenCalled();
    });

    it("deve lançar erro se ambos não forem fornecidos", async () => {
      await expect(useCase.execute({ email: "", code: "" })).rejects.toThrow(
        ValidationError,
      );

      expect(mockRepository.findByEmailAndCode).not.toHaveBeenCalled();
    });
  });

  describe("Verificação de Código", () => {
    it("deve verificar código válido e retornar token", async () => {
      const email = "usuario@email.com";
      const code = "123456";
      const token = "jwt-token-12345";
      const expiresAt = new Date();
      expiresAt.setMinutes(expiresAt.getMinutes() + 5); // Código ainda válido

      const mockVerificationCode = new VerificationCode(
        "uuid-123",
        email,
        code,
        expiresAt,
        new Date(),
        false,
      );

      mockRepository.findByEmailAndCode.mockResolvedValue(mockVerificationCode);
      mockJwtService.generateToken.mockReturnValue(token);

      const result = await useCase.execute({ email, code });

      expect(result.success).toBe(true);
      expect(result.message).toBe("Login realizado com sucesso");
      expect(result.email).toBe(email);
      expect(result.token).toBe(token);
      expect(mockRepository.findByEmailAndCode).toHaveBeenCalledWith(
        email,
        code,
      );
      expect(mockJwtService.generateToken).toHaveBeenCalledWith(email);
    });

    it("deve lançar erro se código não for encontrado", async () => {
      const email = "usuario@email.com";
      const code = "123456";

      mockRepository.findByEmailAndCode.mockResolvedValue(null);

      await expect(useCase.execute({ email, code })).rejects.toThrow(
        AuthenticationError,
      );
      await expect(useCase.execute({ email, code })).rejects.toThrow(
        "Código inválido ou não encontrado",
      );

      expect(mockJwtService.generateToken).not.toHaveBeenCalled();
    });
  });

  describe("Validação de Expiração", () => {
    it("deve lançar erro se código estiver expirado", async () => {
      const email = "usuario@email.com";
      const code = "123456";
      const expiresAt = new Date();
      expiresAt.setMinutes(expiresAt.getMinutes() - 5); // Código expirado

      const mockVerificationCode = new VerificationCode(
        "uuid-123",
        email,
        code,
        expiresAt,
        new Date(),
        false,
      );

      mockRepository.findByEmailAndCode.mockResolvedValue(mockVerificationCode);

      await expect(useCase.execute({ email, code })).rejects.toThrow(
        AuthenticationError,
      );
      await expect(useCase.execute({ email, code })).rejects.toThrow(
        "Código expirado ou já utilizado",
      );

      expect(mockJwtService.generateToken).not.toHaveBeenCalled();
    });
  });

  describe("Validação de Uso", () => {
    it("deve lançar erro se código já foi usado", async () => {
      const email = "usuario@email.com";
      const code = "123456";
      const expiresAt = new Date();
      expiresAt.setMinutes(expiresAt.getMinutes() + 5);

      const mockVerificationCode = new VerificationCode(
        "uuid-123",
        email,
        code,
        expiresAt,
        new Date(),
        true, // já usado
      );

      mockRepository.findByEmailAndCode.mockResolvedValue(mockVerificationCode);

      await expect(useCase.execute({ email, code })).rejects.toThrow(
        AuthenticationError,
      );
      await expect(useCase.execute({ email, code })).rejects.toThrow(
        "Código expirado ou já utilizado",
      );

      expect(mockJwtService.generateToken).not.toHaveBeenCalled();
    });

    it("deve marcar código como usado após verificação bem-sucedida", async () => {
      const email = "usuario@email.com";
      const code = "123456";
      const expiresAt = new Date();
      expiresAt.setMinutes(expiresAt.getMinutes() + 5);

      const mockVerificationCode = new VerificationCode(
        "uuid-123",
        email,
        code,
        expiresAt,
        new Date(),
        false,
      );

      const markAsUsedSpy = jest.spyOn(mockVerificationCode, "markAsUsed");

      mockRepository.findByEmailAndCode.mockResolvedValue(mockVerificationCode);
      mockJwtService.generateToken.mockReturnValue("token-123");

      await useCase.execute({ email, code });

      expect(markAsUsedSpy).toHaveBeenCalled();
      expect(mockVerificationCode.used).toBe(true);
    });
  });

  describe("Geração de Token JWT", () => {
    it("deve gerar token JWT com email do usuário", async () => {
      const email = "usuario@email.com";
      const code = "123456";
      const expiresAt = new Date();
      expiresAt.setMinutes(expiresAt.getMinutes() + 5);

      const mockVerificationCode = new VerificationCode(
        "uuid-123",
        email,
        code,
        expiresAt,
        new Date(),
        false,
      );

      mockRepository.findByEmailAndCode.mockResolvedValue(mockVerificationCode);
      mockJwtService.generateToken.mockReturnValue("jwt-token");

      await useCase.execute({ email, code });

      expect(mockJwtService.generateToken).toHaveBeenCalledWith(email);
    });
  });
});
