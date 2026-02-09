import { VerificationCode } from "../entities/VerificationCode";

export interface IVerificationCodeRepository {
  create(
    email: string,
    code: string,
    expiresAt: Date,
  ): Promise<VerificationCode>;
  findByEmailAndCode(
    email: string,
    code: string,
  ): Promise<VerificationCode | null>;
  invalidateOldCodes(email: string): Promise<void>;
}
