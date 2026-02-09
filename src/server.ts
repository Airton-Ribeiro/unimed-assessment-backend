import dotenv from "dotenv";
dotenv.config();

import { app } from "./app";
import { initializeDatabase } from "./infrastructure/database/config/database";

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    // Inicializar banco de dados
    await initializeDatabase();

    // Iniciar servidor
    app.listen(PORT, () => {
      console.log(`Servidor rodando em http://localhost:${PORT}`);
      console.log(`Documentação Swagger: http://localhost:${PORT}/api-docs`);
      console.log(`API Base URL: http://localhost:${PORT}/api/contatos`);
      console.log(`Health Check: http://localhost:${PORT}/health`);
    });
  } catch (error) {
    console.error("Erro ao iniciar servidor:", error);
    process.exit(1);
  }
};

startServer();
