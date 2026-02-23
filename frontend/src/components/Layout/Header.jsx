"use client";

import { useChat } from "@/context/ChatContext";
import Button from "../UI/Button";

export default function Header() {
  const { startNewChat } = useChat();

  return (
    <header className="flex items-center justify-between px-5 py-3 bg-chat-sidebar border-b border-slate-700/60 z-10 shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-linear-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-base">
          🤖
        </div>
        <span className="font-semibold text-slate-100 text-base tracking-tight">
          AI Chat
        </span>
        <span className="text-xs text-slate-500 bg-slate-800 px-2 py-0.5 rounded-full">
          Gemini
        </span>
      </div>

      {/* Actions */}
      <Button variant="ghost" size="sm" onClick={startNewChat}>
        <svg
          className="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 4v16m8-8H4"
          />
        </svg>
        New Chat
      </Button>
    </header>
  );
}
