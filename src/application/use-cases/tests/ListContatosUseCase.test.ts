import { ListContatosUseCase } from "../ListContatosUseCase";
import { IContatoRepository } from "../../../domain/contato/repositories/IContatoRepository";
import { Contato } from "../../../domain/contato/entities/Contato";

describe("ListContatosUseCase", () => {
  let useCase: ListContatosUseCase;
  let mockRepository: jest.Mocked<IContatoRepository>;

  beforeEach(() => {
    mockRepository = {
      findAll: jest.fn(),
      findById: jest.fn(),
      findByCelular: jest.fn(),
      findByInactive: jest.fn(),
      findFavoritos: jest.fn(),
      save: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      exists: jest.fn(),
    };
    useCase = new ListContatosUseCase(mockRepository);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("Listar todos os contatos", () => {
    it("deve listar todos os contatos sem filtros", async () => {
      const contatos = [
        Contato.reconstitute(
          1,
          "João Silva",
          "joao@email.com",
          "11987654321",
          "1133334444",
          false,
          true,
          new Date(),
        ),
        Contato.reconstitute(
          2,
          "Maria Santos",
          "maria@email.com",
          "11987654322",
          null,
          true,
          true,
          new Date(),
        ),
      ];

      mockRepository.findAll.mockResolvedValue(contatos);

      const resultado = await useCase.execute();

      expect(resultado).toHaveLength(2);
      expect(resultado[0].nome).toBe("João Silva");
      expect(resultado[1].nome).toBe("Maria Santos");
      expect(mockRepository.findAll).toHaveBeenCalledWith(undefined);
    });

    it("deve retornar array vazio quando não há contatos", async () => {
      mockRepository.findAll.mockResolvedValue([]);

      const resultado = await useCase.execute();

      expect(resultado).toHaveLength(0);
      expect(mockRepository.findAll).toHaveBeenCalled();
    });
  });

  describe("Filtrar apenas contatos ativos", () => {
    it("deve listar apenas contatos ativos", async () => {
      const contatosAtivos = [
        Contato.reconstitute(
          1,
          "João Silva",
          "joao@email.com",
          "11987654321",
          null,
          false,
          true,
          new Date(),
        ),
      ];

      mockRepository.findAll.mockResolvedValue(contatosAtivos);

      const resultado = await useCase.execute({ apenasAtivos: true });

      expect(resultado).toHaveLength(1);
      expect(resultado[0].ativo).toBe(true);
      expect(mockRepository.findAll).toHaveBeenCalledWith(true);
    });
  });

  describe("Filtrar apenas contatos favoritos", () => {
    it("deve listar apenas contatos favoritos", async () => {
      const contatosFavoritos = [
        Contato.reconstitute(
          1,
          "Maria Santos",
          "maria@email.com",
          "11987654322",
          null,
          true,
          true,
          new Date(),
        ),
      ];

      mockRepository.findFavoritos.mockResolvedValue(contatosFavoritos);

      const resultado = await useCase.execute({ apenasFavoritos: true });

      expect(resultado).toHaveLength(1);
      expect(resultado[0].favorito).toBe(true);
      expect(resultado[0].nome).toBe("Maria Santos");
      expect(mockRepository.findFavoritos).toHaveBeenCalled();
      expect(mockRepository.findAll).not.toHaveBeenCalled();
    });

    it("deve priorizar filtro de favoritos sobre ativos", async () => {
      const contatosFavoritos = [
        Contato.reconstitute(
          1,
          "Maria Santos",
          "maria@email.com",
          "11987654322",
          null,
          true,
          true,
          new Date(),
        ),
      ];

      mockRepository.findFavoritos.mockResolvedValue(contatosFavoritos);

      await useCase.execute({ apenasFavoritos: true, apenasAtivos: true });

      expect(mockRepository.findFavoritos).toHaveBeenCalled();
      expect(mockRepository.findAll).not.toHaveBeenCalled();
    });
  });

  describe("Formato de resposta", () => {
    it("deve retornar contatos com todos os campos corretos", async () => {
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

      mockRepository.findAll.mockResolvedValue([contato]);

      const resultado = await useCase.execute();

      expect(resultado[0]).toEqual({
        id: 1,
        nome: "João Silva",
        email: "joao@email.com",
        celular: "11987654321",
        telefone: "1133334444",
        favorito: true,
        ativo: true,
        criadoEm,
      });
    });

    it("deve retornar telefone null quando não informado", async () => {
      const contato = Contato.reconstitute(
        1,
        "João Silva",
        "joao@email.com",
        "11987654321",
        null,
        false,
        true,
        new Date(),
      );

      mockRepository.findAll.mockResolvedValue([contato]);

      const resultado = await useCase.execute();

      expect(resultado[0].telefone).toBeNull();
    });
  });
});
