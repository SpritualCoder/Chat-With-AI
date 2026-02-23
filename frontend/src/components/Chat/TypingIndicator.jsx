import Avatar from "../UI/Avatar";

export default function TypingIndicator() {
  return (
    <div className="flex items-end gap-3 px-4 py-2">
      <Avatar role="assistant" />
      <div className="bg-chat-assistant rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="w-2 h-2 bg-slate-400 rounded-full inline-block"
            style={{
              animation: "bounceDot 1.2s infinite ease-in-out",
              animationDelay: `${i * 0.2}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
