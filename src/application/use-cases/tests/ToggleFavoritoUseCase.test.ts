import { ToggleFavoritoUseCase } from "../ToggleFavoritoUseCase";
import { IContatoRepository } from "../../../domain/contato/repositories/IContatoRepository";
import { Contato } from "../../../domain/contato/entities/Contato";
import { NotFoundError } from "../../../shared/errors/NotFoundError";

describe("ToggleFavoritoUseCase", () => {
  let useCase: ToggleFavoritoUseCase;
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
    useCase = new ToggleFavoritoUseCase(mockRepository);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("Marcar como favorito", () => {
    it("deve marcar contato como favorito", async () => {
      const contato = Contato.reconstitute(
        1,
        "João Silva",
        "joao@email.com",
        "11987654321",
        "1133334444",
        false,
        true,
        new Date(),
      );

      const marcarSpy = jest.spyOn(contato, "marcarComoFavorito");

      mockRepository.findById.mockResolvedValue(contato);
      mockRepository.update.mockResolvedValue(undefined);

      const resultado = await useCase.execute(1, true);

      expect(mockRepository.findById).toHaveBeenCalledWith(1);
      expect(marcarSpy).toHaveBeenCalled();
      expect(mockRepository.update).toHaveBeenCalledWith(contato);
      expect(resultado.favorito).toBe(true);
    });

    it("deve marcar contato já favorito como favorito", async () => {
      const contato = Contato.reconstitute(
        1,
        "João Silva",
        "joao@email.com",
        "11987654321",
        null,
        true,
        true,
        new Date(),
      );

      mockRepository.findById.mockResolvedValue(contato);
      mockRepository.update.mockResolvedValue(undefined);

      const resultado = await useCase.execute(1, true);

      expect(resultado.favorito).toBe(true);
    });
  });

  describe("Desmarcar como favorito", () => {
    it("deve desmarcar contato favorito", async () => {
      const contato = Contato.reconstitute(
        1,
        "Maria Santos",
        "maria@email.com",
        "11987654322",
        null,
        true,
        true,
        new Date(),
      );

      const desmarcarSpy = jest.spyOn(contato, "desmarcarComoFavorito");

      mockRepository.findById.mockResolvedValue(contato);
      mockRepository.update.mockResolvedValue(undefined);

      const resultado = await useCase.execute(1, false);

      expect(desmarcarSpy).toHaveBeenCalled();
      expect(resultado.favorito).toBe(false);
    });

    it("deve desmarcar contato não favorito", async () => {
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

      mockRepository.findById.mockResolvedValue(contato);
      mockRepository.update.mockResolvedValue(undefined);

      const resultado = await useCase.execute(1, false);

      expect(resultado.favorito).toBe(false);
    });
  });

  describe("Erros", () => {
    it("deve lançar NotFoundError quando contato não existe", async () => {
      mockRepository.findById.mockResolvedValue(null);

      await expect(useCase.execute(999, true)).rejects.toThrow(NotFoundError);
      await expect(useCase.execute(999, true)).rejects.toThrow(
        "Contato não encontrado.",
      );
      expect(mockRepository.update).not.toHaveBeenCalled();
    });
  });

  describe("Formato de resposta", () => {
    it("deve retornar DTO completo ao marcar favorito", async () => {
      const criadoEm = new Date();
      const contato = Contato.reconstitute(
        1,
        "João Silva",
        "joao@email.com",
        "11987654321",
        "1133334444",
        false,
        true,
        criadoEm,
      );

      mockRepository.findById.mockResolvedValue(contato);
      mockRepository.update.mockResolvedValue(undefined);

      const resultado = await useCase.execute(1, true);

      expect(resultado).toEqual({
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

    it("deve retornar contato atualizado com todos os campos", async () => {
      const contato = Contato.reconstitute(
        2,
        "Maria Santos",
        "maria@email.com",
        "11987654322",
        null,
        true,
        true,
        new Date(),
      );

      mockRepository.findById.mockResolvedValue(contato);
      mockRepository.update.mockResolvedValue(undefined);

      const resultado = await useCase.execute(2, false);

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

  describe("Persistência", () => {
    it("deve salvar mudanças no repositório", async () => {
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

      mockRepository.findById.mockResolvedValue(contato);
      mockRepository.update.mockResolvedValue(undefined);

      await useCase.execute(1, true);

      expect(mockRepository.update).toHaveBeenCalledWith(contato);
      expect(mockRepository.update).toHaveBeenCalledTimes(1);
    });
  });
});
