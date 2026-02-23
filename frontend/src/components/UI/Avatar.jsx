export default function Avatar({ role }) {
  const isUser = role === "user";
  return (
    <div
      className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold select-none
        ${
          isUser
            ? "bg-primary-600 text-white"
            : "bg-linear-to-br from-violet-500 to-indigo-600 text-white"
        }`}
    >
      {isUser ? "U" : "AI"}
    </div>
  );
}
