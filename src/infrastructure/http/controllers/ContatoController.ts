import { Request, Response } from "express";
import { ContatoRepository } from "../../database/repositories/ContatoRepository";
import { CreateContatoUseCase } from "../../../application/use-cases/CreateContatoUseCase";
import { UpdateContatoUseCase } from "../../../application/use-cases/UpdateContatoUseCase";
import { InactiveContatoUseCase } from "../../../application/use-cases/InactiveContatoUseCase";
import { ToggleFavoritoUseCase } from "../../../application/use-cases/ToggleFavoritoUseCase";
import { GetContatoByIdUseCase } from "../../../application/use-cases/GetContatoByIdUseCase";
import { ListContatosUseCase } from "../../../application/use-cases/ListContatosUseCase";
import { ReativarContatoUseCase } from "../../../application/use-cases/ReativarContatoUseCase";

export class ContatoController {
  // GET /api/contatos
  static async index(req: Request, res: Response): Promise<void> {
    const repository = new ContatoRepository();
    const useCase = new ListContatosUseCase(repository);

    const { apenasAtivos, apenasFavoritos } = req.query;

    const contatos = await useCase.execute({
      apenasAtivos: apenasAtivos === "true",
      apenasFavoritos: apenasFavoritos === "true",
      apenasInativos: req.query.apenasInativos === "true",
    });

    res.status(200).json({
      success: true,
      data: contatos,
    });
  }

  // GET /api/contatos/:id
  static async show(req: Request, res: Response): Promise<void> {
    const repository = new ContatoRepository();
    const useCase = new GetContatoByIdUseCase(repository);

    const { id } = req.params;

    if (Array.isArray(id)) {
      res.status(400).json({ error: "ID inválido" });
      return;
    }

    const parsedId = parseInt(id, 10);
    const contato = await useCase.execute(parsedId);

    res.status(200).json({
      success: true,
      data: contato,
    });
  }

  // POST /api/contatos
  static async store(req: Request, res: Response): Promise<void> {
    const repository = new ContatoRepository();
    const useCase = new CreateContatoUseCase(repository);

    const contato = await useCase.execute(req.body);

    res.status(201).json({
      success: true,
      message: "Contato criado com sucesso",
      data: contato,
    });
  }

  // PUT /api/contatos/:id
  static async update(req: Request, res: Response): Promise<void> {
    const repository = new ContatoRepository();
    const useCase = new UpdateContatoUseCase(repository);

    const { id } = req.params;

    if (Array.isArray(id)) {
      res.status(400).json({ error: "ID inválido" });
      return;
    }

    const parsedId = parseInt(id, 10);
    const contato = await useCase.execute(parsedId, req.body);

    res.status(200).json({
      success: true,
      message: "Contato atualizado com sucesso",
      data: contato,
    });
  }

  // PATCH /api/contatos/:id/inativar
  static async inactivate(req: Request, res: Response): Promise<void> {
    const repository = new ContatoRepository();
    const useCase = new InactiveContatoUseCase(repository);

    const { id } = req.params;

    if (Array.isArray(id)) {
      res.status(400).json({ error: "ID inválido" });
      return;
    }

    const parsedId = parseInt(id, 10);
    await useCase.execute(parsedId);

    res.status(200).json({
      success: true,
      message: "Contato inativado com sucesso",
    });
  }

  // PATCH /api/contatos/:id/reativar
  static async reativar(req: Request, res: Response): Promise<void> {
    const repository = new ContatoRepository();
    const useCase = new ReativarContatoUseCase(repository);

    const { id } = req.params;

    if (Array.isArray(id)) {
      res.status(400).json({ error: "ID inválido" });
      return;
    }

    const parsedId = parseInt(id, 10);
    await useCase.execute(parsedId);

    res.status(200).json({
      success: true,
      message: "Contato reativado com sucesso",
    });
  }

  // PATCH /api/contatos/:id/favorito
  static async toggleFavorito(req: Request, res: Response): Promise<void> {
    const repository = new ContatoRepository();
    const useCase = new ToggleFavoritoUseCase(repository);

    const { id } = req.params;

    if (Array.isArray(id)) {
      res.status(400).json({ error: "ID inválido" });
      return;
    }

    const parsedId = parseInt(id, 10);
    const { favorito } = req.body;

    const contato = await useCase.execute(parsedId, favorito);

    res.status(200).json({
      success: true,
      message: favorito
        ? "Contato marcado como favorito"
        : "Contato desmarcado como favorito",
      data: contato,
    });
  }
}
