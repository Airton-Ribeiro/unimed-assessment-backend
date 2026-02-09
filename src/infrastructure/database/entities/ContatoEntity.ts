import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
} from "typeorm";

@Entity({ schema: "desafio", name: "contato" })
export class ContatoEntity {
  @PrimaryGeneratedColumn({ name: "contato_id" })
  id!: number;

  @Column({ name: "contato_nome", type: "varchar", length: 100 })
  nome!: string;

  @Column({ name: "contato_email", type: "varchar", length: 255 })
  email!: string;

  @Column({
    name: "contato_celular",
    type: "varchar",
    length: 11,
    unique: true,
  })
  celular!: string;

  @Column({
    name: "contato_telefone",
    type: "varchar",
    length: 10,
    nullable: true,
  })
  telefone!: string | null;

  @Column({
    name: "contato_sn_favorito",
    type: "char",
    length: 1,
    default: "N",
  })
  favorito!: string;

  @Column({ name: "contato_sn_ativo", type: "char", length: 1, default: "S" })
  ativo!: string;

  @CreateDateColumn({ name: "contato_dh_cad", type: "timestamp" })
  criadoEm!: Date;
}
