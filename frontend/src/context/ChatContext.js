"use client";

import { createContext, useContext, useState, useCallback } from "react";
import { v4 as uuidv4 } from "uuid";
import { sendChatMessage } from "@/services/api";

const ChatContext = createContext(null);

export function ChatProvider({ children }) {
  // Each session: { id, title, messages: [{id, role, content, timestamp}] }
  const [sessions, setSessions] = useState([createNewSession()]);
  const [activeSessionId, setActiveSessionId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Derive active session
  const activeSession =
    sessions.find((s) => s.id === activeSessionId) || sessions[0];

  // ── Helpers ──────────────────────────────────────────────────────────────

  function createNewSession(title = "New Chat") {
    return { id: uuidv4(), title, messages: [] };
  }

  const updateSession = useCallback((sessionId, updater) => {
    setSessions((prev) =>
      prev.map((s) => (s.id === sessionId ? updater(s) : s)),
    );
  }, []);

  // ── Actions ───────────────────────────────────────────────────────────────

  const sendMessage = useCallback(
    async (content) => {
      if (!content.trim() || isLoading) return;

      const session = sessions.find((s) => s.id === activeSession.id);
      const userMsg = {
        id: uuidv4(),
        role: "user",
        content: content.trim(),
        timestamp: new Date().toISOString(),
      };

      // Auto-title the session from the first message
      const isFirstMessage = session.messages.length === 0;

      // Optimistically add user message
      updateSession(activeSession.id, (s) => ({
        ...s,
        title: isFirstMessage ? content.trim().slice(0, 40) : s.title,
        messages: [...s.messages, userMsg],
      }));

      setIsLoading(true);
      setError(null);

      try {
        // Build history for the API (include new user message)
        const apiMessages = [...session.messages, userMsg].map((m) => ({
          role: m.role,
          content: m.content,
        }));

        const replyText = await sendChatMessage(apiMessages);

        const assistantMsg = {
          id: uuidv4(),
          role: "assistant",
          content: replyText,
          timestamp: new Date().toISOString(),
        };

        updateSession(activeSession.id, (s) => ({
          ...s,
          messages: [...s.messages, assistantMsg],
        }));
      } catch (err) {
        setError(err.message || "Something went wrong. Please try again.");
      } finally {
        setIsLoading(false);
      }
    },
    [activeSession, sessions, isLoading, updateSession],
  );

  const startNewChat = useCallback(() => {
    const newSession = createNewSession();
    setSessions((prev) => [newSession, ...prev]);
    setActiveSessionId(newSession.id);
    setError(null);
  }, []);

  const switchSession = useCallback((sessionId) => {
    setActiveSessionId(sessionId);
    setError(null);
  }, []);

  const deleteSession = useCallback(
    (sessionId) => {
      setSessions((prev) => {
        const remaining = prev.filter((s) => s.id !== sessionId);
        if (remaining.length === 0) {
          const fresh = createNewSession();
          setActiveSessionId(fresh.id);
          return [fresh];
        }
        if (activeSession.id === sessionId) {
          setActiveSessionId(remaining[0].id);
        }
        return remaining;
      });
    },
    [activeSession],
  );

  const clearError = useCallback(() => setError(null), []);

  return (
    <ChatContext.Provider
      value={{
        sessions,
        activeSession,
        isLoading,
        error,
        sendMessage,
        startNewChat,
        switchSession,
        deleteSession,
        clearError,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error("useChat must be used within a ChatProvider");
  return ctx;
}
