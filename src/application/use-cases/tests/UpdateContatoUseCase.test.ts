import { UpdateContatoUseCase } from "../UpdateContatoUseCase";
import { IContatoRepository } from "../../../domain/contato/repositories/IContatoRepository";
import { Contato } from "../../../domain/contato/entities/Contato";
import { ValidationError } from "../../../shared/errors/ValidationError";
import { NotFoundError } from "../../../shared/errors/NotFoundError";

describe("UpdateContatoUseCase", () => {
  let useCase: UpdateContatoUseCase;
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
    useCase = new UpdateContatoUseCase(mockRepository);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("Atualizar contato", () => {
    it("deve atualizar nome do contato", async () => {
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

      const atualizarSpy = jest.spyOn(contato, "atualizar");

      mockRepository.findById.mockResolvedValue(contato);
      mockRepository.update.mockResolvedValue(undefined);

      const resultado = await useCase.execute(1, {
        nome: "João Silva Santos",
      });

      expect(atualizarSpy).toHaveBeenCalledWith({
        nome: "João Silva Santos",
      });
      expect(mockRepository.update).toHaveBeenCalledWith(contato);
      expect(resultado.nome).toBe("João Silva Santos");
    });

    it("deve atualizar email do contato", async () => {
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

      const resultado = await useCase.execute(1, {
        email: "joao.silva@email.com",
      });

      expect(resultado.email).toBe("joao.silva@email.com");
    });

    it("deve atualizar telefone do contato", async () => {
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

      mockRepository.findById.mockResolvedValue(contato);
      mockRepository.update.mockResolvedValue(undefined);

      const resultado = await useCase.execute(1, { telefone: "1133335555" });

      expect(resultado.telefone).toBe("1133335555");
    });

    it("deve atualizar múltiplos campos ao mesmo tempo", async () => {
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

      mockRepository.findById.mockResolvedValue(contato);
      mockRepository.update.mockResolvedValue(undefined);

      const resultado = await useCase.execute(1, {
        nome: "João Silva Santos",
        email: "joao.santos@email.com",
        telefone: "1133335555",
      });

      expect(resultado.nome).toBe("João Silva Santos");
      expect(resultado.email).toBe("joao.santos@email.com");
      expect(resultado.telefone).toBe("1133335555");
    });

    it("deve remover telefone quando passar null", async () => {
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

      mockRepository.findById.mockResolvedValue(contato);
      mockRepository.update.mockResolvedValue(undefined);

      const resultado = await useCase.execute(1, { telefone: "" });

      expect(resultado.telefone).toBeNull();
    });
  });

  describe("Validações", () => {
    it("deve lançar NotFoundError quando contato não existe", async () => {
      mockRepository.findById.mockResolvedValue(null);

      await expect(useCase.execute(999, { nome: "Teste" })).rejects.toThrow(
        NotFoundError,
      );
      await expect(useCase.execute(999, { nome: "Teste" })).rejects.toThrow(
        "Contato não encontrado",
      );
      expect(mockRepository.update).not.toHaveBeenCalled();
    });

    it("deve lançar ValidationError para nome inválido", async () => {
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

      await expect(useCase.execute(1, { nome: "" })).rejects.toThrow(
        ValidationError,
      );
      expect(mockRepository.update).not.toHaveBeenCalled();
    });

    it("deve lançar ValidationError para email inválido", async () => {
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

      await expect(
        useCase.execute(1, { email: "email-invalido" }),
      ).rejects.toThrow(ValidationError);
      expect(mockRepository.update).not.toHaveBeenCalled();
    });

    it("deve lançar ValidationError para telefone inválido", async () => {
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

      await expect(useCase.execute(1, { telefone: "123" })).rejects.toThrow(
        ValidationError,
      );
      expect(mockRepository.update).not.toHaveBeenCalled();
    });

    it("não deve permitir atualizar celular", async () => {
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

      const resultado = await useCase.execute(1, { nome: "João Silva Santos" });

      expect(resultado.celular).toBe("11987654321");
    });
  });

  describe("Formato de resposta", () => {
    it("deve retornar DTO completo do contato atualizado", async () => {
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
      mockRepository.update.mockResolvedValue(undefined);

      const resultado = await useCase.execute(1, {
        nome: "João Silva Santos",
      });

      expect(resultado).toEqual({
        id: 1,
        nome: "João Silva Santos",
        email: "joao@email.com",
        celular: "11987654321",
        telefone: "1133334444",
        favorito: true,
        ativo: true,
        criadoEm,
      });
    });

    it("deve retornar todos os campos necessários", async () => {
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

      const resultado = await useCase.execute(1, { nome: "João Santos" });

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
    it("deve salvar alterações no repositório", async () => {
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

      await useCase.execute(1, { nome: "João Silva Santos" });

      expect(mockRepository.update).toHaveBeenCalledWith(contato);
      expect(mockRepository.update).toHaveBeenCalledTimes(1);
    });

    it("deve buscar contato antes de atualizar", async () => {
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

      await useCase.execute(1, { nome: "João Silva Santos" });

      const findByIdCalls = (mockRepository.findById as jest.Mock).mock
        .invocationCallOrder[0];
      const updateCalls = (mockRepository.update as jest.Mock).mock
        .invocationCallOrder[0];

      expect(findByIdCalls).toBeLessThan(updateCalls);
    });
  });
});
