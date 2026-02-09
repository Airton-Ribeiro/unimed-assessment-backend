// src/infrastructure/http/middlewares/authMiddleware.ts
import { Request, Response, NextFunction } from "express";
import { JwtService } from "../../services/JwtService";
import { UnauthorizedError } from "../../../shared/errors/UnauthorizedError";

export interface AuthenticatedRequest extends Request {
  user?: {
    email: string;
  };
}

export const authMiddleware = (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      throw new UnauthorizedError("Token não fornecido");
    }

    const parts = authHeader.split(" ");

    if (parts.length !== 2) {
      throw new UnauthorizedError("Formato de token inválido");
    }

    const [scheme, token] = parts;

    if (!/^Bearer$/i.test(scheme)) {
      throw new UnauthorizedError("Token mal formatado");
    }

    const jwtService = new JwtService();
    const payload = jwtService.verifyToken(token);

    req.user = { email: payload.email };

    return next();
  } catch (error) {
    next(error);
  }
};
