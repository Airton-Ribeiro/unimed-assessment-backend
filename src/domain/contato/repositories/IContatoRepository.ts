import { Contato } from "../entities/Contato";

export interface IContatoRepository {
  findAll(apenasAtivos?: boolean): Promise<Contato[]>;
  findById(id: number): Promise<Contato | null>;
  findByCelular(celular: string): Promise<Contato | null>;
  findFavoritos(): Promise<Contato[]>;
  findByInactive(): Promise<Contato[]>;
  save(contato: Contato): Promise<Contato>;
  update(contato: Contato): Promise<void>;
  delete(id: number): Promise<void>;
  exists(celular: string): Promise<boolean>;
}
