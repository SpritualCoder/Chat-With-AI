const express = require("express");
const router = express.Router();
const { sendMessage, healthCheck } = require("../controllers/chatController");
const rateLimiter = require("../middlewares/rateLimiter");

// GET  /api/chat/health — health check (no rate limit)
router.get("/health", healthCheck);

// POST /api/chat — send message to AI (rate limited)
router.post("/", rateLimiter, sendMessage);

module.exports = router;
