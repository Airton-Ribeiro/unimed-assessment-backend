import jwt, { SignOptions } from "jsonwebtoken";
import { UnauthorizedError } from "../../shared/errors/UnauthorizedError";

export interface TokenPayload {
  email: string;
  iat?: number;
  exp?: number;
}

export class JwtService {
  private secret: string;

  constructor() {
    this.secret =
      process.env.JWT_SECRET || "your-secret-key-change-in-production";
  }

  generateToken(email: string): string {
    return jwt.sign({ email }, this.secret, { expiresIn: "24h" });
  }

  verifyToken(token: string): TokenPayload {
    try {
      return jwt.verify(token, this.secret) as TokenPayload;
    } catch (error) {
      throw new UnauthorizedError("Token inválido ou expirado");
    }
  }

  decodeToken(token: string): TokenPayload | null {
    try {
      return jwt.decode(token) as TokenPayload;
    } catch {
      return null;
    }
  }
}
