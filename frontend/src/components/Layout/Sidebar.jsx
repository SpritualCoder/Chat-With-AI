"use client";

import { useChat } from "@/context/ChatContext";
import { truncate, formatDateLabel } from "@/utils/helpers";

export default function Sidebar() {
  const {
    sessions,
    activeSession,
    switchSession,
    deleteSession,
    startNewChat,
  } = useChat();

  return (
    <aside className="hidden md:flex flex-col w-64 bg-chat-sidebar border-r border-slate-700/60 shrink-0">
      {/* New Chat Button */}
      <div className="p-3">
        <button
          onClick={startNewChat}
          className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-slate-600/60 hover:bg-slate-700/50 text-slate-300 hover:text-white text-sm transition-colors"
        >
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
          New chat
        </button>
      </div>

      {/* Session List */}
      <div className="flex-1 overflow-y-auto px-2 pb-4">
        {sessions.length === 0 ? (
          <p className="text-xs text-slate-600 text-center mt-6">
            No chats yet
          </p>
        ) : (
          <ul className="space-y-0.5">
            {sessions.map((session) => {
              const isActive = session.id === activeSession?.id;
              const firstMsg = session.messages[0];
              const label = truncate(session.title || "New Chat", 34);
              const dateLabel = firstMsg
                ? formatDateLabel(firstMsg.timestamp)
                : "";

              return (
                <li key={session.id}>
                  <div
                    className={`group flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl cursor-pointer transition-colors
                      ${
                        isActive
                          ? "bg-slate-700/70 text-white"
                          : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200"
                      }`}
                    onClick={() => switchSession(session.id)}
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm truncate">{label}</p>
                      {dateLabel && (
                        <p className="text-xs text-slate-600 truncate">
                          {dateLabel}
                        </p>
                      )}
                    </div>

                    {/* Delete button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteSession(session.id);
                      }}
                      className="opacity-0 group-hover:opacity-100 text-slate-600 hover:text-red-400 transition-all shrink-0"
                      aria-label="Delete chat"
                    >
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
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-slate-700/60">
        <p className="text-xs text-slate-600 text-center">
          Powered by Google Gemini
        </p>
      </div>
    </aside>
  );
}
