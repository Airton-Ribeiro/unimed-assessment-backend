import { DataSource } from "typeorm";
import { ContatoEntity } from "../entities/ContatoEntity";
import { VerificationCodeEntity } from "../entities/VerificationCodeEntity";
import { Contato } from "../../../domain/contato/entities/Contato";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: parseInt(process.env.DB_PORT || "5432"),
  username: process.env.DB_USERNAME || "postgres",
  password: process.env.DB_PASSWORD || "postgres",
  database: process.env.DB_NAME || "agenda_contatos",
  schema: process.env.DB_SCHEMA || "public",
  synchronize: false,
  logging: process.env.NODE_ENV === "development",
  entities: [ContatoEntity, VerificationCodeEntity],
  subscribers: [],
  migrations: [],
});

export const initializeDatabase = async (): Promise<void> => {
  try {
    await AppDataSource.initialize();
    console.log("Database connection established successfully.");
  } catch (error) {
    console.error("Error during database initialization:", error);
    process.exit(1);
  }
};
