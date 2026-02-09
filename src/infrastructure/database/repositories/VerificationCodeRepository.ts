// src/infrastructure/database/repositories/VerificationCodeRepository.ts
import { Repository } from "typeorm";
import { AppDataSource } from "../config/database";
import { VerificationCodeEntity } from "../entities/VerificationCodeEntity";
import { IVerificationCodeRepository } from "../../../domain/auth/repositories/IVerificationCodeRepository";
import { VerificationCode } from "../../../domain/auth/entities/VerificationCode";

export class VerificationCodeRepository implements IVerificationCodeRepository {
  private repository: Repository<VerificationCodeEntity>;

  constructor() {
    this.repository = AppDataSource.getRepository(VerificationCodeEntity);
  }

  async create(
    email: string,
    code: string,
    expiresAt: Date,
  ): Promise<VerificationCode> {
    const entity = this.repository.create({
      email,
      code,
      expiresAt,
      used: false,
    });

    const saved = await this.repository.save(entity);

    return new VerificationCode(
      saved.id,
      saved.email,
      saved.code,
      saved.expiresAt,
      saved.createdAt,
      saved.used,
    );
  }

  async findByEmailAndCode(
    email: string,
    code: string,
  ): Promise<VerificationCode | null> {
    const entity = await this.repository.findOne({
      where: { email, code },
      order: { createdAt: "DESC" },
    });

    if (!entity) return null;

    return new VerificationCode(
      entity.id,
      entity.email,
      entity.code,
      entity.expiresAt,
      entity.createdAt,
      entity.used,
    );
  }

  async invalidateOldCodes(email: string): Promise<void> {
    await this.repository.update({ email, used: false }, { used: true });
  }
}
