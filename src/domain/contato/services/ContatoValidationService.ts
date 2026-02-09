import validator from "validator";

export interface ValidationError {
  field: string;
  message: string;
}

export class ContatoValidationService {
  static validate(data: {
    nome: string;
    email: string;
    celular: string;
    telefone?: string | null;
  }): ValidationError[] {
    const errors: ValidationError[] = [];

    // Validar nome
    if (!data.nome || data.nome.trim().length === 0) {
      errors.push({ field: "nome", message: "O nome é obrigatório." });
    } else if (data.nome.trim().length < 2) {
      errors.push({
        field: "nome",
        message: "O nome deve ter pelo menos 2 caracteres.",
      });
    } else if (data.nome.trim().length > 100) {
      errors.push({
        field: "nome",
        message: "O nome deve ter no máximo 100 caracteres.",
      });
    }

    // Validar email
    if (!data.email || data.email.trim().length === 0) {
      errors.push({ field: "email", message: "O email é obrigatório." });
    } else if (!validator.isEmail(data.email)) {
      errors.push({ field: "email", message: "Email inválido." });
    } else if (data.email.length > 255) {
      errors.push({
        field: "email",
        message: "O email deve ter no máximo 255 caracteres.",
      });
    }

    // Validar celular
    if (!data.celular || data.celular.trim().length === 0) {
      errors.push({ field: "celular", message: "O celular é obrigatório." });
    } else {
      const celularLimpo = data.celular.replace(/\D/g, "");
      if (celularLimpo.length !== 11) {
        errors.push({
          field: "celular",
          message: "O celular deve ter 11 dígitos (DDD + número).",
        });
      }
    }

    // Validar telefone (opcional)
    if (data.telefone && data.telefone.trim().length > 0) {
      const telefoneLimpo = data.telefone.replace(/\D/g, "");
      if (telefoneLimpo.length !== 10) {
        errors.push({
          field: "telefone",
          message: "O telefone deve ter 10 dígitos (DDD + número).",
        });
      }
    }

    return errors;
  }

  static sanitizeCelular(celular: string): string {
    return celular.replace(/\D/g, "");
  }

  static sanitizeTelefone(telefone: string | null): string | null {
    return telefone ? telefone.replace(/\D/g, "") : null;
  }
}
