import ReactMarkdown from "react-markdown";
import Avatar from "../UI/Avatar";
import { formatTime } from "@/utils/helpers";

export default function MessageBubble({ message }) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex items-end gap-3 px-4 py-2 ${isUser ? "flex-row-reverse" : "flex-row"}`}
    >
      <Avatar role={message.role} />

      <div
        className={`flex flex-col gap-1 max-w-[75%] ${isUser ? "items-end" : "items-start"}`}
      >
        <div
          className={`px-4 py-3 rounded-2xl text-sm leading-relaxed
            ${
              isUser
                ? "bg-primary-600 text-white rounded-br-sm"
                : "bg-chat-assistant text-slate-100 rounded-bl-sm"
            }`}
        >
          {isUser ? (
            <p className="whitespace-pre-wrap">{message.content}</p>
          ) : (
            <div className="markdown-body">
              <ReactMarkdown>{message.content}</ReactMarkdown>
            </div>
          )}
        </div>
        <span className="text-xs text-slate-500 px-1">
          {formatTime(message.timestamp)}
        </span>
      </div>
    </div>
  );
}
