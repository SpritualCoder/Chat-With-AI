const express = require("express");
const router = express.Router();
const chatRoutes = require("./chatRoutes");

// Mount routes
router.use("/chat", chatRoutes);

// Base API health check
router.get("/", (req, res) => {
  res.json({
    success: true,
    message: "AI Chat API v1.0",
    endpoints: {
      chat: "POST /api/chat",
      health: "GET /api/chat/health",
    },
  });
});

module.exports = router;
