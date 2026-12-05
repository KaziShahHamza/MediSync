// server/routes/ai.routes.js

// Defines authenticated AI summary and chat endpoints.
// Delegates request handling to controllers and validation middleware.

import express from "express";

import auth from "../middlewares/auth.js";
import { aiGenerationLimiter } from "../middlewares/rateLimiters.js";
import { guestAiQuotaGuard } from "../middlewares/guestQuotaGuard.js";
import { validateAIChatMessage } from "../middlewares/aiChatValidation.js";
import validate, { validateObjectIdParam } from "../middlewares/validate.js";
import { aiLanguageSchema, emptyBodySchema } from "../validators/ai.schema.js";

import {
  getAISummary,
  generateAISummary,
} from "../controllers/aiSummaryController.js";

import {
  getAIChats,
  getAIChat,
  createAIChat,
  sendAIChatMessage,
  deleteAIChat,
} from "../controllers/aiChatController.js";

const router = express.Router();

// Reject malformed :chatId params with 400 before controllers run.
router.param("chatId", validateObjectIdParam);

// Register cached and manual AI summary endpoints.
router.get("/summary", auth, getAISummary);
router.post(
  "/summary/generate",
  auth,
  aiGenerationLimiter,
  validate(aiLanguageSchema),
  guestAiQuotaGuard,
  generateAISummary,
);

// Register AI chat management endpoints.
router.get("/chats", auth, getAIChats);
router.get("/chats/:chatId", auth, getAIChat);
router.post(
  "/chats",
  auth,
  aiGenerationLimiter,
  validate(emptyBodySchema),
  guestAiQuotaGuard,
  createAIChat,
);

// Validate and rate-limit chat messages before reaching the controller.
router.post(
  "/chats/:chatId/messages",
  auth,
  aiGenerationLimiter,
  validateAIChatMessage,
  guestAiQuotaGuard,
  sendAIChatMessage,
);

router.delete("/chats/:chatId", auth, deleteAIChat);

export default router;
