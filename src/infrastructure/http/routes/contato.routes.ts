import { Router } from "express";
import { ContatoController } from "../controllers/ContatoController";
import { asyncHandler } from "../middlewares/asyncHandler";
import { authMiddleware } from "../middlewares/AuthMiddleware";

const router = Router();

/**
 * @swagger
 * /api/contatos:
 *   get:
 *     summary: Lista todos os contatos
 *     description: Retorna uma lista de contatos com opção de filtrar por ativos, favoritos ou inativos
 *     tags: [Contatos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: apenasAtivos
 *         schema:
 *           type: boolean
 *         description: Filtrar apenas contatos ativos
 *       - in: query
 *         name: apenasFavoritos
 *         schema:
 *           type: boolean
 *         description: Filtrar apenas contatos favoritos
 *       - in: query
 *         name: apenasInativos
 *         schema:
 *           type: boolean
 *         description: Filtrar apenas contatos inativos
 *     responses:
 *       200:
 *         description: Lista de contatos retornada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Contato'
 *       401:
 *         description: Não autorizado - Token inválido ou ausente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UnauthorizedError'
 */
router.get("/", authMiddleware, asyncHandler(ContatoController.index));

/**
 * @swagger
 * /api/contatos/{id}:
 *   get:
 *     summary: Busca um contato por ID
 *     description: Retorna os detalhes de um contato específico
 *     tags: [Contatos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do contato
 *     responses:
 *       200:
 *         description: Contato encontrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/Contato'
 *       401:
 *         description: Não autorizado - Token inválido ou ausente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UnauthorizedError'
 *       404:
 *         description: Contato não encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get("/:id", authMiddleware, asyncHandler(ContatoController.show));

/**
 * @swagger
 * /api/contatos:
 *   post:
 *     summary: Cria um novo contato
 *     description: Cadastra um novo contato no sistema com validação de celular único
 *     tags: [Contatos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateContatoDTO'
 *     responses:
 *       201:
 *         description: Contato criado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Contato criado com sucesso
 *                 data:
 *                   $ref: '#/components/schemas/Contato'
 *       400:
 *         description: Dados inválidos ou celular já cadastrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       401:
 *         description: Não autorizado - Token inválido ou ausente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UnauthorizedError'
 */
router.post("/", authMiddleware, asyncHandler(ContatoController.store));

/**
 * @swagger
 * /api/contatos/{id}:
 *   put:
 *     summary: Atualiza um contato existente
 *     description: Atualiza as informações de um contato (não é possível alterar o celular)
 *     tags: [Contatos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do contato
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateContatoDTO'
 *     responses:
 *       200:
 *         description: Contato atualizado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Contato atualizado com sucesso
 *                 data:
 *                   $ref: '#/components/schemas/Contato'
 *       400:
 *         description: Dados inválidos
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       401:
 *         description: Não autorizado - Token inválido ou ausente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UnauthorizedError'
 *       404:
 *         description: Contato não encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.put("/:id", authMiddleware, asyncHandler(ContatoController.update));

/**
 * @swagger
 * /api/contatos/{id}/reativar:
 *   patch:
 *     summary: Reativa um contato inativo
 *     description: Marca um contato inativo como ativo novamente
 *     tags: [Contatos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do contato
 *     responses:
 *       200:
 *         description: Contato reativado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Contato reativado com sucesso
 *       401:
 *         description: Não autorizado - Token inválido ou ausente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UnauthorizedError'
 *       404:
 *         description: Contato não encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.patch(
  "/:id/reativar",
  authMiddleware,
  asyncHandler(ContatoController.reativar),
);

/**
 * @swagger
 * /api/contatos/{id}/inativar:
 *   patch:
 *     summary: Inativa um contato
 *     description: Marca um contato como inativo (não exclui do banco de dados)
 *     tags: [Contatos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do contato
 *     responses:
 *       200:
 *         description: Contato inativado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Contato inativado com sucesso
 *       401:
 *         description: Não autorizado - Token inválido ou ausente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UnauthorizedError'
 *       404:
 *         description: Contato não encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.patch(
  "/:id/inativar",
  authMiddleware,
  asyncHandler(ContatoController.inactivate),
);

/**
 * @swagger
 * /api/contatos/{id}/favorito:
 *   patch:
 *     summary: Marca/desmarca contato como favorito
 *     description: Alterna o status de favorito de um contato
 *     tags: [Contatos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do contato
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ToggleFavoritoDTO'
 *     responses:
 *       200:
 *         description: Status de favorito atualizado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Contato marcado como favorito
 *                 data:
 *                   $ref: '#/components/schemas/Contato'
 *       401:
 *         description: Não autorizado - Token inválido ou ausente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UnauthorizedError'
 *       404:
 *         description: Contato não encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.patch(
  "/:id/favorito",
  authMiddleware,
  asyncHandler(ContatoController.toggleFavorito),
);

export default router;
