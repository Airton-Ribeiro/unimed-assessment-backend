import { GetContatoByIdUseCase } from "../GetContatoByIdUseCase";
import { IContatoRepository } from "../../../domain/contato/repositories/IContatoRepository";
import { Contato } from "../../../domain/contato/entities/Contato";
import { NotFoundError } from "../../../shared/errors/NotFoundError";

describe("GetContatoByIdUseCase", () => {
  let useCase: GetContatoByIdUseCase;
  let mockRepository: jest.Mocked<IContatoRepository>;

  beforeEach(() => {
    mockRepository = {
      findAll: jest.fn(),
      findById: jest.fn(),
      findByCelular: jest.fn(),
      findFavoritos: jest.fn(),
      findByInactive: jest.fn(),
      save: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      exists: jest.fn(),
    };
    useCase = new GetContatoByIdUseCase(mockRepository);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("Buscar contato por ID", () => {
    it("deve retornar contato quando encontrado", async () => {
      const criadoEm = new Date();
      const contato = Contato.reconstitute(
        1,
        "João Silva",
        "joao@email.com",
        "11987654321",
        "1133334444",
        true,
        true,
        criadoEm,
      );

      mockRepository.findById.mockResolvedValue(contato);

      const resultado = await useCase.execute(1);

      expect(resultado).toBeDefined();
      expect(resultado.id).toBe(1);
      expect(resultado.nome).toBe("João Silva");
      expect(resultado.email).toBe("joao@email.com");
      expect(resultado.celular).toBe("11987654321");
      expect(resultado.telefone).toBe("1133334444");
      expect(resultado.favorito).toBe(true);
      expect(resultado.ativo).toBe(true);
      expect(resultado.criadoEm).toBe(criadoEm);
      expect(mockRepository.findById).toHaveBeenCalledWith(1);
    });

    it("deve lançar NotFoundError quando contato não existe", async () => {
      mockRepository.findById.mockResolvedValue(null);

      await expect(useCase.execute(999)).rejects.toThrow(NotFoundError);
      await expect(useCase.execute(999)).rejects.toThrow(
        "Contato não encontrado.",
      );
      expect(mockRepository.findById).toHaveBeenCalledWith(999);
    });

    it("deve buscar contato com telefone null", async () => {
      const contato = Contato.reconstitute(
        2,
        "Maria Santos",
        "maria@email.com",
        "11987654322",
        null,
        false,
        true,
        new Date(),
      );

      mockRepository.findById.mockResolvedValue(contato);

      const resultado = await useCase.execute(2);

      expect(resultado.telefone).toBeNull();
    });

    it("deve buscar contato inativo", async () => {
      const contato = Contato.reconstitute(
        3,
        "Pedro Souza",
        "pedro@email.com",
        "11987654323",
        null,
        false,
        false,
        new Date(),
      );

      mockRepository.findById.mockResolvedValue(contato);

      const resultado = await useCase.execute(3);

      expect(resultado.ativo).toBe(false);
    });
  });

  describe("Formato de resposta", () => {
    it("deve retornar DTO com estrutura correta", async () => {
      const contato = Contato.reconstitute(
        1,
        "João Silva",
        "joao@email.com",
        "11987654321",
        "1133334444",
        true,
        true,
        new Date(),
      );

      mockRepository.findById.mockResolvedValue(contato);

      const resultado = await useCase.execute(1);

      expect(resultado).toHaveProperty("id");
      expect(resultado).toHaveProperty("nome");
      expect(resultado).toHaveProperty("email");
      expect(resultado).toHaveProperty("celular");
      expect(resultado).toHaveProperty("telefone");
      expect(resultado).toHaveProperty("favorito");
      expect(resultado).toHaveProperty("ativo");
      expect(resultado).toHaveProperty("criadoEm");
    });
  });
});
