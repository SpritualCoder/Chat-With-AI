import "./globals.css";

export const metadata = {
  title: "AI Chat App",
  description: "Chat with AI powered by Google Gemini",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="h-full antialiased">{children}</body>
    </html>
  );
}
