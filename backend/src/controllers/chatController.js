const aiService = require("../services/aiService");
const logger = require("../utils/logger");

/**
 * POST /api/chat
 * Body: { messages: [{ role: "user"|"assistant", content: "string" }] }
 * Returns: { success: true, reply: "string", timestamp: "ISO string" }
 */
const sendMessage = async (req, res, next) => {
  try {
    const { messages } = req.body;

    // --- Validation ---
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({
        success: false,
        error: "Invalid request. 'messages' must be an array.",
      });
    }

    if (messages.length === 0) {
      return res.status(400).json({
        success: false,
        error: "'messages' array cannot be empty.",
      });
    }

    // Validate each message has required fields
    for (const msg of messages) {
      if (!msg.role || !msg.content) {
        return res.status(400).json({
          success: false,
          error: "Each message must have 'role' and 'content' fields.",
        });
      }
      if (!["user", "assistant"].includes(msg.role)) {
        return res.status(400).json({
          success: false,
          error: "Message 'role' must be either 'user' or 'assistant'.",
        });
      }
      if (typeof msg.content !== "string" || msg.content.trim() === "") {
        return res.status(400).json({
          success: false,
          error: "Message 'content' must be a non-empty string.",
        });
      }
    }

    // Ensure the last message is from the user
    const lastMessage = messages[messages.length - 1];
    if (lastMessage.role !== "user") {
      return res.status(400).json({
        success: false,
        error: "The last message must be from the 'user'.",
      });
    }

    logger.info(`Chat request received. History length: ${messages.length}`);

    // --- Call AI Service ---
    const reply = await aiService.sendMessage(messages);

    res.status(200).json({
      success: true,
      reply,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    next(error); // Forward to global error handler
  }
};

/**
 * GET /api/chat/health
 * Simple health check to confirm the AI service is configured
 */
const healthCheck = (req, res) => {
  res.status(200).json({
    success: true,
    message: "AI Chat API is running.",
    model: process.env.AI_MODEL || "gemini-1.5-flash",
    timestamp: new Date().toISOString(),
  });
};

module.exports = { sendMessage, healthCheck };
