import { CreateContatoUseCase } from "../CreateContatoUseCase";
import { IContatoRepository } from "../../../domain/contato/repositories/IContatoRepository";
import { Contato } from "../../../domain/contato/entities/Contato";
import { ValidationError } from "../../../shared/errors/ValidationError";

describe("CreateContatoUseCase", () => {
  let useCase: CreateContatoUseCase;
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
    useCase = new CreateContatoUseCase(mockRepository);
  });

  it("deve criar um contato com dados válidos", async () => {
    const dados = {
      nome: "João Silva",
      email: "joao@email.com",
      celular: "11987654321",
      telefone: "1133334444",
    };

    mockRepository.findByCelular.mockResolvedValue(null);
    mockRepository.save.mockResolvedValue(
      Contato.reconstitute(
        1,
        dados.nome,
        dados.email,
        dados.celular,
        dados.telefone,
        false,
        true,
        new Date(),
      ),
    );

    const resultado = await useCase.execute(dados);

    expect(resultado).toBeDefined();
    expect(resultado.nome).toBe(dados.nome);
    expect(resultado.celular).toBe(dados.celular);
    expect(mockRepository.findByCelular).toHaveBeenCalledWith(dados.celular);
    expect(mockRepository.save).toHaveBeenCalled();
  });

  it("deve lançar erro se contato já existe", async () => {
    const dados = {
      nome: "João Silva",
      email: "joao@email.com",
      celular: "11987654321",
    };

    const contatoExistente = Contato.reconstitute(
      1,
      "Outro Nome",
      "outro@email.com",
      dados.celular,
      null,
      false,
      true,
      new Date(),
    );
    mockRepository.findByCelular.mockResolvedValue(contatoExistente);

    await expect(useCase.execute(dados)).rejects.toThrow(ValidationError);
    expect(mockRepository.save).not.toHaveBeenCalled();
  });

  it("deve lançar erro com dados inválidos", async () => {
    const dados = {
      nome: "",
      email: "email-invalido",
      celular: "123",
    };

    await expect(useCase.execute(dados)).rejects.toThrow(ValidationError);
    expect(mockRepository.save).not.toHaveBeenCalled();
  });
});
