import { JwtService } from "../JwtService";
import { UnauthorizedError } from "../../../shared/errors/UnauthorizedError";
import jwt from "jsonwebtoken";

describe("JwtService", () => {
  let jwtService: JwtService;

  beforeEach(() => {
    jwtService = new JwtService();
  });

  describe("generateToken", () => {
    it("deve gerar um token JWT válido", () => {
      const email = "usuario@email.com";
      const token = jwtService.generateToken(email);

      expect(token).toBeDefined();
      expect(typeof token).toBe("string");
      expect(token.split(".").length).toBe(3);
    });

    it("deve gerar tokens diferentes para chamadas subsequentes", async () => {
      const email = "usuario@email.com";
      const token1 = jwtService.generateToken(email);

      await new Promise((resolve) => setTimeout(resolve, 1100));

      const token2 = jwtService.generateToken(email);

      expect(token1).not.toBe(token2);
    });

    it("deve incluir email no payload do token", () => {
      const email = "usuario@email.com";
      const token = jwtService.generateToken(email);

      const decoded = jwtService.decodeToken(token);

      expect(decoded?.email).toBe(email);
    });
  });

  describe("verifyToken", () => {
    it("deve verificar token válido", () => {
      const email = "usuario@email.com";
      const token = jwtService.generateToken(email);

      const payload = jwtService.verifyToken(token);

      expect(payload).toBeDefined();
      expect(payload.email).toBe(email);
      expect(payload.iat).toBeDefined();
      expect(payload.exp).toBeDefined();
    });

    it("deve lançar erro para token inválido", () => {
      const invalidToken = "token.invalido.aqui";

      expect(() => jwtService.verifyToken(invalidToken)).toThrow(
        UnauthorizedError,
      );
      expect(() => jwtService.verifyToken(invalidToken)).toThrow(
        "Token inválido ou expirado",
      );
    });

    it("deve lançar erro para token expirado", () => {
      const email = "usuario@email.com";
      const expiredToken = jwt.sign({ email }, "test-secret", {
        expiresIn: "-1h",
      });

      // Mock do secret para ser o mesmo
      process.env.JWT_SECRET = "test-secret";
      const service = new JwtService();

      expect(() => service.verifyToken(expiredToken)).toThrow(
        UnauthorizedError,
      );
    });
  });

  describe("decodeToken", () => {
    it("deve decodificar token sem verificar assinatura", () => {
      const email = "usuario@email.com";
      const token = jwtService.generateToken(email);

      const decoded = jwtService.decodeToken(token);

      expect(decoded).toBeDefined();
      expect(decoded?.email).toBe(email);
    });

    it("deve retornar null para token inválido", () => {
      const invalidToken = "token-completamente-invalido";

      const decoded = jwtService.decodeToken(invalidToken);

      expect(decoded).toBeNull();
    });
  });
});
