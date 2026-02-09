// src/infrastructure/http/controllers/AuthController.ts
import { Request, Response } from "express";
import { SendVerificationCodeUseCase } from "../../../application/use-cases/SendVerificationCodeUseCase";
import { VerifyCodeUseCase } from "../../../application/use-cases/VerifyCodeUseCase";
import { VerificationCodeRepository } from "../../database/repositories/VerificationCodeRepository";
import { EmailService } from "../../services/EmailService";
import { JwtService } from "../../services/JwtService";

export class AuthController {
  async sendCode(req: Request, res: Response): Promise<Response> {
    const verificationCodeRepository = new VerificationCodeRepository();
    const emailService = new EmailService();
    const sendCodeUseCase = new SendVerificationCodeUseCase(
      verificationCodeRepository,
      emailService,
    );

    const result = await sendCodeUseCase.execute(req.body);
    return res.status(200).json(result);
  }

  async verifyCode(req: Request, res: Response): Promise<Response> {
    const verificationCodeRepository = new VerificationCodeRepository();
    const jwtService = new JwtService();
    const verifyCodeUseCase = new VerifyCodeUseCase(
      verificationCodeRepository,
      jwtService,
    );

    const result = await verifyCodeUseCase.execute(req.body);
    return res.status(200).json(result);
  }
}
