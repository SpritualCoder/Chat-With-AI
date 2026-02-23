"use client";

import { useEffect, useRef } from "react";
import { useChat } from "@/context/ChatContext";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";
import MessageInput from "./MessageInput";

function EmptyState() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center px-6 select-none">
      <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-3xl shadow-lg">
        🤖
      </div>
      <div>
        <h2 className="text-xl font-semibold text-slate-200 mb-1">
          How can I help you today?
        </h2>
        <p className="text-slate-500 text-sm">
          Powered by Google Gemini · Type a message to start
        </p>
      </div>
    </div>
  );
}

export default function ChatWindow() {
  const { activeSession, isLoading, error, clearError } = useChat();
  const bottomRef = useRef(null);
  const messages = activeSession?.messages || [];

  // Auto-scroll to bottom on new messages or loading state change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  return (
    <div className="flex flex-col h-full">
      {/* Messages area */}
      <div className="flex-1 overflow-y-auto py-4 space-y-1">
        {messages.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            {messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} />
            ))}
            {isLoading && <TypingIndicator />}
          </>
        )}

        {/* Error banner */}
        {error && (
          <div className="mx-4 mt-2 flex items-center justify-between gap-3 bg-red-900/30 border border-red-700/50 text-red-300 text-sm rounded-xl px-4 py-3">
            <span>⚠️ {error}</span>
            <button
              onClick={clearError}
              className="text-red-400 hover:text-red-200 transition-colors font-bold text-lg leading-none"
              aria-label="Dismiss error"
            >
              ×
            </button>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input bar */}
      <MessageInput />
    </div>
  );
}
