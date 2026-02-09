// src/domain/auth/entities/tests/VerificationCode.test.ts
import { VerificationCode } from "../VerificationCode";

describe("VerificationCode Entity", () => {
  describe("Constructor", () => {
    it("deve criar um código de verificação", () => {
      const id = "uuid-123";
      const email = "usuario@email.com";
      const code = "123456";
      const expiresAt = new Date();
      const createdAt = new Date();

      const verificationCode = new VerificationCode(
        id,
        email,
        code,
        expiresAt,
        createdAt,
        false,
      );

      expect(verificationCode.id).toBe(id);
      expect(verificationCode.email).toBe(email);
      expect(verificationCode.code).toBe(code);
      expect(verificationCode.expiresAt).toBe(expiresAt);
      expect(verificationCode.createdAt).toBe(createdAt);
      expect(verificationCode.used).toBe(false);
    });
  });

  describe("isExpired", () => {
    it("deve retornar false se código não estiver expirado", () => {
      const expiresAt = new Date();
      expiresAt.setMinutes(expiresAt.getMinutes() + 5);

      const verificationCode = new VerificationCode(
        "uuid-123",
        "usuario@email.com",
        "123456",
        expiresAt,
        new Date(),
        false,
      );

      expect(verificationCode.isExpired()).toBe(false);
    });

    it("deve retornar true se código estiver expirado", () => {
      const expiresAt = new Date();
      expiresAt.setMinutes(expiresAt.getMinutes() - 5);

      const verificationCode = new VerificationCode(
        "uuid-123",
        "usuario@email.com",
        "123456",
        expiresAt,
        new Date(),
        false,
      );

      expect(verificationCode.isExpired()).toBe(true);
    });
  });

  describe("isValid", () => {
    it("deve retornar true se código não foi usado e não está expirado", () => {
      const expiresAt = new Date();
      expiresAt.setMinutes(expiresAt.getMinutes() + 5);

      const verificationCode = new VerificationCode(
        "uuid-123",
        "usuario@email.com",
        "123456",
        expiresAt,
        new Date(),
        false,
      );

      expect(verificationCode.isValid()).toBe(true);
    });

    it("deve retornar false se código foi usado", () => {
      const expiresAt = new Date();
      expiresAt.setMinutes(expiresAt.getMinutes() + 5);

      const verificationCode = new VerificationCode(
        "uuid-123",
        "usuario@email.com",
        "123456",
        expiresAt,
        new Date(),
        true,
      );

      expect(verificationCode.isValid()).toBe(false);
    });

    it("deve retornar false se código está expirado", () => {
      const expiresAt = new Date();
      expiresAt.setMinutes(expiresAt.getMinutes() - 5);

      const verificationCode = new VerificationCode(
        "uuid-123",
        "usuario@email.com",
        "123456",
        expiresAt,
        new Date(),
        false,
      );

      expect(verificationCode.isValid()).toBe(false);
    });
  });

  describe("markAsUsed", () => {
    it("deve marcar código como usado", () => {
      const expiresAt = new Date();
      expiresAt.setMinutes(expiresAt.getMinutes() + 5);

      const verificationCode = new VerificationCode(
        "uuid-123",
        "usuario@email.com",
        "123456",
        expiresAt,
        new Date(),
        false,
      );

      expect(verificationCode.used).toBe(false);

      verificationCode.markAsUsed();

      expect(verificationCode.used).toBe(true);
    });
  });
});
