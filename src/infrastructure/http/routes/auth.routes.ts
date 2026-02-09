// src/infrastructure/http/routes/auth.routes.ts
import { Router } from "express";
import { AuthController } from "../controllers/AuthController";
import { asyncHandler } from "../middlewares/asyncHandler";

const router = Router();
const authController = new AuthController();

/**
 * @swagger
 * /api/auth/send-code:
 *   post:
 *     summary: Envia código de verificação por email
 *     description: Solicita o envio de um código de 6 dígitos para o email informado. O código expira em 10 minutos.
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/SendCodeRequest'
 *     responses:
 *       200:
 *         description: Código enviado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SendCodeResponse'
 *       400:
 *         description: Email inválido
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post(
  "/send-code",
  asyncHandler((req, res) => authController.sendCode(req, res)),
);

/**
 * @swagger
 * /api/auth/verify-code:
 *   post:
 *     summary: Verifica código de autenticação
 *     description: Valida o código de 6 dígitos enviado por email e retorna um token JWT para autenticação nas demais rotas.
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/VerifyCodeRequest'
 *     responses:
 *       200:
 *         description: Login realizado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/VerifyCodeResponse'
 *       400:
 *         description: Código inválido ou expirado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       401:
 *         description: Código não encontrado ou inválido
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post(
  "/verify-code",
  asyncHandler((req, res) => authController.verifyCode(req, res)),
);

export default router;
