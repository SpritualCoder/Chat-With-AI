const rateLimit = require("express-rate-limit");
const config = require("../config");
const logger = require("../utils/logger");

const rateLimiter = rateLimit({
  windowMs: config.rateLimit.windowMs, // default: 1 minute
  max: config.rateLimit.maxRequests, // default: 30 requests per window
  standardHeaders: true, // Return rate limit info in headers
  legacyHeaders: false,
  message: {
    success: false,
    error: "Too many requests. Please slow down and try again in a minute.",
  },
  handler: (req, res, next, options) => {
    logger.warn(`Rate limit exceeded for IP: ${req.ip}`);
    res.status(429).json(options.message);
  },
});

module.exports = rateLimiter;
