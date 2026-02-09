import { SendVerificationCodeUseCase } from "../SendVerificationCodeUseCase";
import { IVerificationCodeRepository } from "../../../domain/auth/repositories/IVerificationCodeRepository";
import { EmailService } from "../../../infrastructure/services/EmailService";
import { ValidationError } from "../../../shared/errors/ValidationError";
import { VerificationCode } from "../../../domain/auth/entities/VerificationCode";

// Mock do EmailService
jest.mock("../../../infrastructure/services/EmailService");

describe("SendVerificationCodeUseCase", () => {
  let useCase: SendVerificationCodeUseCase;
  let mockRepository: jest.Mocked<IVerificationCodeRepository>;
  let mockEmailService: jest.Mocked<EmailService>;

  beforeEach(() => {
    mockRepository = {
      create: jest.fn(),
      findByEmailAndCode: jest.fn(),
      invalidateOldCodes: jest.fn(),
    };

    mockEmailService = new EmailService() as jest.Mocked<EmailService>;
    mockEmailService.sendVerificationCode = jest.fn();

    useCase = new SendVerificationCodeUseCase(mockRepository, mockEmailService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("Validação de Email", () => {
    it("deve enviar código para email válido", async () => {
      const email = "usuario@email.com";
      const expiresAt = new Date();
      expiresAt.setMinutes(expiresAt.getMinutes() + 10);

      const mockVerificationCode = new VerificationCode(
        "uuid-123",
        email,
        "123456",
        expiresAt,
        new Date(),
        false,
      );

      mockRepository.invalidateOldCodes.mockResolvedValue(undefined);
      mockRepository.create.mockResolvedValue(mockVerificationCode);
      mockEmailService.sendVerificationCode.mockResolvedValue(undefined);

      const result = await useCase.execute({ email });

      expect(result.success).toBe(true);
      expect(result.message).toBe("Código de verificação enviado com sucesso.");
      expect(mockRepository.invalidateOldCodes).toHaveBeenCalledWith(email);
      expect(mockRepository.create).toHaveBeenCalled();
      expect(mockEmailService.sendVerificationCode).toHaveBeenCalled();
    });

    it("deve lançar erro para email inválido", async () => {
      const invalidEmails = [
        "email-sem-arroba",
        "@email.com",
        "email@",
        "email@.com",
        "",
      ];

      for (const email of invalidEmails) {
        await expect(useCase.execute({ email })).rejects.toThrow(
          ValidationError,
        );
        expect(mockRepository.create).not.toHaveBeenCalled();
        expect(mockEmailService.sendVerificationCode).not.toHaveBeenCalled();
      }
    });
  });

  describe("Invalidação de Códigos Antigos", () => {
    it("deve invalidar códigos antigos antes de criar novo", async () => {
      const email = "usuario@email.com";
      const expiresAt = new Date();
      expiresAt.setMinutes(expiresAt.getMinutes() + 10);

      const mockVerificationCode = new VerificationCode(
        "uuid-123",
        email,
        "123456",
        expiresAt,
        new Date(),
        false,
      );

      mockRepository.invalidateOldCodes.mockResolvedValue(undefined);
      mockRepository.create.mockResolvedValue(mockVerificationCode);
      mockEmailService.sendVerificationCode.mockResolvedValue(undefined);

      await useCase.execute({ email });

      expect(mockRepository.invalidateOldCodes).toHaveBeenCalledWith(email);
      expect(mockRepository.create).toHaveBeenCalled();

      // Verifica ordem das chamadas
      const invalidateCallOrder = (
        mockRepository.invalidateOldCodes as jest.Mock
      ).mock.invocationCallOrder[0];
      const createCallOrder = (mockRepository.create as jest.Mock).mock
        .invocationCallOrder[0];
      expect(invalidateCallOrder).toBeLessThan(createCallOrder);
    });
  });

  describe("Geração de Código", () => {
    it("deve gerar código de 6 dígitos", async () => {
      const email = "usuario@email.com";
      let capturedCode = "";

      mockRepository.invalidateOldCodes.mockResolvedValue(undefined);
      mockRepository.create.mockImplementation(
        async (email, code, expiresAt) => {
          capturedCode = code;
          return new VerificationCode(
            "uuid-123",
            email,
            code,
            expiresAt,
            new Date(),
            false,
          );
        },
      );
      mockEmailService.sendVerificationCode.mockResolvedValue(undefined);

      await useCase.execute({ email });

      expect(capturedCode).toMatch(/^\d{6}$/);
      expect(parseInt(capturedCode)).toBeGreaterThanOrEqual(100000);
      expect(parseInt(capturedCode)).toBeLessThanOrEqual(999999);
    });

    it("deve definir expiração para 10 minutos", async () => {
      const email = "usuario@email.com";
      let capturedExpiresAt: Date;

      mockRepository.invalidateOldCodes.mockResolvedValue(undefined);
      mockRepository.create.mockImplementation(
        async (email, code, expiresAt) => {
          capturedExpiresAt = expiresAt;
          return new VerificationCode(
            "uuid-123",
            email,
            code,
            expiresAt,
            new Date(),
            false,
          );
        },
      );
      mockEmailService.sendVerificationCode.mockResolvedValue(undefined);

      const beforeCall = new Date();
      await useCase.execute({ email });
      const afterCall = new Date();

      const expectedMinExpiration = new Date(
        beforeCall.getTime() + 9 * 60 * 1000,
      ); // 9 min
      const expectedMaxExpiration = new Date(
        afterCall.getTime() + 11 * 60 * 1000,
      ); // 11 min

      expect(capturedExpiresAt!).toBeInstanceOf(Date);
      expect(capturedExpiresAt!.getTime()).toBeGreaterThanOrEqual(
        expectedMinExpiration.getTime(),
      );
      expect(capturedExpiresAt!.getTime()).toBeLessThanOrEqual(
        expectedMaxExpiration.getTime(),
      );
    });
  });

  describe("Envio de Email", () => {
    it("deve enviar email com código gerado", async () => {
      const email = "usuario@email.com";
      let capturedCode = "";

      mockRepository.invalidateOldCodes.mockResolvedValue(undefined);
      mockRepository.create.mockImplementation(
        async (email, code, expiresAt) => {
          capturedCode = code;
          return new VerificationCode(
            "uuid-123",
            email,
            code,
            expiresAt,
            new Date(),
            false,
          );
        },
      );
      mockEmailService.sendVerificationCode.mockResolvedValue(undefined);

      await useCase.execute({ email });

      expect(mockEmailService.sendVerificationCode).toHaveBeenCalledWith(
        email,
        capturedCode,
      );
    });

    it("deve lançar erro se envio de email falhar", async () => {
      const email = "usuario@email.com";

      mockRepository.invalidateOldCodes.mockResolvedValue(undefined);
      mockRepository.create.mockResolvedValue(
        new VerificationCode(
          "uuid-123",
          email,
          "123456",
          new Date(),
          new Date(),
          false,
        ),
      );
      mockEmailService.sendVerificationCode.mockRejectedValue(
        new Error("Erro ao enviar email"),
      );

      await expect(useCase.execute({ email })).rejects.toThrow(
        "Erro ao enviar email",
      );
    });
  });
});
