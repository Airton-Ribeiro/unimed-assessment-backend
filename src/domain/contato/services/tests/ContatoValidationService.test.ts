import { ContatoValidationService } from "../ContatoValidationService";

describe("ContatoValidationService", () => {
  describe("validate", () => {
    it("deve validar dados corretos", () => {
      const dados = {
        nome: "João Silva",
        email: "joao@email.com",
        celular: "11987654321",
        telefone: "1133334444",
      };

      const erros = ContatoValidationService.validate(dados);
      expect(erros).toHaveLength(0);
    });

    it("deve retornar erro para nome vazio", () => {
      const dados = {
        nome: "",
        email: "joao@email.com",
        celular: "11987654321",
      };

      const erros = ContatoValidationService.validate(dados);
      expect(erros.length).toBeGreaterThan(0);
      expect(erros.some((e) => e.field === "nome")).toBe(true);
    });

    it("deve retornar erro para email inválido", () => {
      const dados = {
        nome: "João Silva",
        email: "email-invalido",
        celular: "11987654321",
      };

      const erros = ContatoValidationService.validate(dados);
      expect(erros.some((e) => e.field === "email")).toBe(true);
    });

    it("deve retornar erro para celular com menos de 11 dígitos", () => {
      const dados = {
        nome: "João Silva",
        email: "joao@email.com",
        celular: "11987654",
      };

      const erros = ContatoValidationService.validate(dados);
      expect(erros.some((e) => e.field === "celular")).toBe(true);
    });
  });

  describe("sanitizeCelular", () => {
    it("deve remover caracteres não numéricos", () => {
      const resultado =
        ContatoValidationService.sanitizeCelular("(11) 98765-4321");
      expect(resultado).toBe("11987654321");
    });
  });
});
