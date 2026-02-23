const { GoogleGenerativeAI } = require("@google/generative-ai");
const config = require("../config");
const logger = require("../utils/logger");

// Initialize Gemini client
const genAI = new GoogleGenerativeAI(config.ai.apiKey);

/**
 * System instruction for the AI chatbot personality.
 * Customize this to change the bot's behavior.
 */
const SYSTEM_INSTRUCTION = `You are a helpful, friendly, and concise AI assistant. 
You provide accurate and thoughtful responses. 
If you don't know something, you say so honestly. 
Keep responses clear and well-structured.`;

/**
 * Send a message to Gemini AI and get a response.
 *
 * @param {Array} messages - Chat history array: [{ role: "user"|"model", content: "..." }]
 * @returns {Promise<string>} - AI response text
 */
const sendMessage = async (messages) => {
  try {
    const model = genAI.getGenerativeModel({
      model: config.ai.model,
      systemInstruction: SYSTEM_INSTRUCTION,
    });

    // Convert our message format to Gemini's format
    // Gemini uses "model" instead of "assistant" for role
    const history = messages.slice(0, -1).map((msg) => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content }],
    }));

    // The latest message is the new user prompt
    const latestMessage = messages[messages.length - 1];

    // Start a chat session with history
    const chat = model.startChat({ history });

    logger.debug(
      `Sending message to Gemini: "${latestMessage.content.substring(0, 80)}..."`,
    );

    const result = await chat.sendMessage(latestMessage.content);
    const responseText = result.response.text();

    logger.debug(`Gemini responded successfully.`);
    return responseText;
  } catch (error) {
    logger.error(`Gemini AI Error: ${error.message}`);

    // Provide user-friendly error messages
    if (error.message?.includes("API_KEY_INVALID")) {
      throw new Error("Invalid AI API key. Please check your configuration.");
    } else if (error.message?.includes("QUOTA_EXCEEDED")) {
      throw new Error("AI API quota exceeded. Please try again later.");
    } else if (error.message?.includes("SAFETY")) {
      throw new Error(
        "Your message was flagged by safety filters. Please rephrase.",
      );
    } else {
      throw new Error("Failed to get a response from AI. Please try again.");
    }
  }
};

module.exports = { sendMessage };
