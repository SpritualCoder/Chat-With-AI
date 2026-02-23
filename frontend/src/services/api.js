import axios from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const apiClient = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  headers: { "Content-Type": "application/json" },
  timeout: 30000, // 30 seconds
});

/**
 * Send chat messages to the backend and get AI reply.
 * @param {Array} messages - [{ role: "user"|"assistant", content: "string" }]
 * @returns {Promise<string>} - AI reply text
 */
export async function sendChatMessage(messages) {
  try {
    const { data } = await apiClient.post("/chat", { messages });
    return data.reply;
  } catch (error) {
    if (error.response) {
      // Server responded with an error status
      const msg =
        error.response.data?.error?.message || error.response.data?.error;
      throw new Error(msg || "Server error. Please try again.");
    } else if (error.code === "ECONNABORTED") {
      throw new Error(
        "Request timed out. The AI is taking too long to respond.",
      );
    } else {
      throw new Error("Cannot connect to the server. Is the backend running?");
    }
  }
}

/**
 * Check if the backend AI service is healthy.
 * @returns {Promise<object>}
 */
export async function checkHealth() {
  const { data } = await apiClient.get("/chat/health");
  return data;
}
