require("dotenv").config();
const express = require("express");
const helmet = require("helmet");
const morgan = require("morgan");

const corsMiddleware = require("./src/middlewares/cors");
const { notFound, errorHandler } = require("./src/middlewares/errorHandler");
const routes = require("./src/routes");
const logger = require("./src/utils/logger");
const config = require("./src/config");

const app = express();

// ─── Security Middlewares ───────────────────────────────────────────────────
app.use(helmet()); // Sets secure HTTP headers
app.use(corsMiddleware); // CORS — allow frontend origin

// ─── Parsing Middlewares ────────────────────────────────────────────────────
app.use(express.json({ limit: "10kb" })); // Parse JSON body (limit size)
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded body

// ─── Logging ────────────────────────────────────────────────────────────────
if (config.server.nodeEnv === "development") {
  app.use(morgan("dev")); // Colorful dev logs: GET /api/chat 200 12ms
} else {
  app.use(morgan("combined")); // Standard Apache-style logs for production
}

// ─── Routes ─────────────────────────────────────────────────────────────────
app.use("/api", routes);

// ─── Error Handling ──────────────────────────────────────────────────────────
app.use(notFound); // 404 for unmatched routes
app.use(errorHandler); // Global error handler

// ─── Start Server ────────────────────────────────────────────────────────────
const PORT = config.server.port;
app.listen(PORT, () => {
  logger.info(
    `🚀 Server running in ${config.server.nodeEnv} mode on port ${PORT}`,
  );
  logger.info(`📡 API available at: http://localhost:${PORT}/api`);
  logger.info(`🤖 AI Model: ${config.ai.model}`);
});

module.exports = app;
