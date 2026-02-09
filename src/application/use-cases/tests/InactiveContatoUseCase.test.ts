import { InactiveContatoUseCase } from "../InactiveContatoUseCase";
import { IContatoRepository } from "../../../domain/contato/repositories/IContatoRepository";
import { Contato } from "../../../domain/contato/entities/Contato";
import { NotFoundError } from "../../../shared/errors/NotFoundError";

describe("InactiveContatoUseCase", () => {
  let useCase: InactiveContatoUseCase;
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
    useCase = new InactiveContatoUseCase(mockRepository);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("Inativar contato", () => {
    it("deve inativar contato ativo", async () => {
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

      const inativarSpy = jest.spyOn(contato, "inativar");

      mockRepository.findById.mockResolvedValue(contato);
      mockRepository.update.mockResolvedValue(undefined);

      await useCase.execute(1);

      expect(mockRepository.findById).toHaveBeenCalledWith(1);
      expect(inativarSpy).toHaveBeenCalled();
      expect(mockRepository.update).toHaveBeenCalledWith(contato);
    });

    it("deve lançar NotFoundError quando contato não existe", async () => {
      mockRepository.findById.mockResolvedValue(null);

      await expect(useCase.execute(999)).rejects.toThrow(NotFoundError);
      await expect(useCase.execute(999)).rejects.toThrow(
        "Contato não encontrado.",
      );
      expect(mockRepository.update).not.toHaveBeenCalled();
    });

    it("deve inativar contato que já está inativo", async () => {
      const contato = Contato.reconstitute(
        1,
        "João Silva",
        "joao@email.com",
        "11987654321",
        null,
        false,
        false,
        new Date(),
      );

      mockRepository.findById.mockResolvedValue(contato);
      mockRepository.update.mockResolvedValue(undefined);

      await useCase.execute(1);

      expect(mockRepository.update).toHaveBeenCalledWith(contato);
    });

    it("deve inativar contato favorito", async () => {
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

      mockRepository.findById.mockResolvedValue(contato);
      mockRepository.update.mockResolvedValue(undefined);

      await useCase.execute(1);

      expect(contato.favorito).toBe(true);
      expect(mockRepository.update).toHaveBeenCalled();
    });
  });

  describe("Validações", () => {
    it("deve buscar contato antes de inativar", async () => {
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

      await useCase.execute(1);

      const findByIdCalls = (mockRepository.findById as jest.Mock).mock
        .invocationCallOrder[0];
      const updateCalls = (mockRepository.update as jest.Mock).mock
        .invocationCallOrder[0];

      expect(findByIdCalls).toBeLessThan(updateCalls);
    });

    it("não deve retornar nada ao inativar com sucesso", async () => {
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

      const resultado = await useCase.execute(1);

      expect(resultado).toBeUndefined();
    });
  });
});
