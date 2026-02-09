import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from "typeorm";

@Entity({ name: "verification_codes", schema: "desafio" })
export class VerificationCodeEntity {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar", length: 255 })
  email!: string;

  @Column({ type: "varchar", length: 6 })
  code!: string;

  @Column({ type: "timestamp", name: "expires_at" })
  expiresAt!: Date;

  @CreateDateColumn({ type: "timestamp", name: "created_at" })
  createdAt!: Date;

  @Column({ type: "boolean", default: false })
  used!: boolean;
}
