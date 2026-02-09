import { Repository } from "typeorm";
import { AppDataSource } from "../config/database";
import { ContatoEntity } from "../entities/ContatoEntity";
import { IContatoRepository } from "../../../domain/contato/repositories/IContatoRepository";
import { Contato } from "../../../domain/contato/entities/Contato";

export class ContatoRepository implements IContatoRepository {
  private repository: Repository<ContatoEntity>;

  constructor() {
    this.repository = AppDataSource.getRepository(ContatoEntity);
  }

  async findAll(apenasAtivos = true): Promise<Contato[]> {
    const query = this.repository.createQueryBuilder("contato");

    if (apenasAtivos) {
      query.where("contato.contato_sn_ativo = :ativo", { ativo: "S" });
    }

    query.orderBy("contato.contato_dh_cad", "DESC");

    const entities = await query.getMany();
    return entities.map((entity) => this.toDomain(entity));
  }

  async findByInactive(): Promise<Contato[]> {
    const entities = await this.repository.find({
      where: { ativo: "N" },
      order: { criadoEm: "DESC" },
    });
    return entities.map((entity) => this.toDomain(entity));
  }

  async findById(id: number): Promise<Contato | null> {
    const entity = await this.repository.findOne({ where: { id } });
    return entity ? this.toDomain(entity) : null;
  }

  async findByCelular(celular: string): Promise<Contato | null> {
    const entity = await this.repository.findOne({ where: { celular } });
    return entity ? this.toDomain(entity) : null;
  }

  async findFavoritos(): Promise<Contato[]> {
    const entities = await this.repository.find({
      where: { favorito: "S", ativo: "S" },
      order: { criadoEm: "DESC" },
    });
    return entities.map((entity) => this.toDomain(entity));
  }

  async save(contato: Contato): Promise<Contato> {
    const entity = this.toEntity(contato);
    const saved = await this.repository.save(entity);
    return this.toDomain(saved);
  }

  async update(contato: Contato): Promise<void> {
    const entity = this.toEntity(contato);
    await this.repository.save(entity);
  }

  async delete(id: number): Promise<void> {
    await this.repository.delete(id);
  }

  async exists(celular: string): Promise<boolean> {
    const count = await this.repository.count({ where: { celular } });
    return count > 0;
  }

  private toDomain(entity: ContatoEntity): Contato {
    return Contato.reconstitute(
      entity.id,
      entity.nome,
      entity.email,
      entity.celular,
      entity.telefone,
      entity.favorito === "S",
      entity.ativo === "S",
      entity.criadoEm,
    );
  }

  private toEntity(contato: Contato): ContatoEntity {
    const entity = new ContatoEntity();
    if (contato.id > 0) entity.id = contato.id;
    entity.nome = contato.nome;
    entity.email = contato.email;
    entity.celular = contato.celular;
    entity.telefone = contato.telefone;
    entity.favorito = contato.favorito ? "S" : "N";
    entity.ativo = contato.ativo ? "S" : "N";
    entity.criadoEm = contato.criadoEm;
    return entity;
  }
}
