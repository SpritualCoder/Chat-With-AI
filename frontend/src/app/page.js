"use client";

import { ChatProvider } from "@/context/ChatContext";
import Header from "@/components/Layout/Header";
import Sidebar from "@/components/Layout/Sidebar";
import ChatWindow from "@/components/Chat/ChatWindow";

export default function Home() {
  return (
    <ChatProvider>
      <div className="flex flex-col h-screen bg-chat-bg overflow-hidden">
        <Header />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar />
          <main className="flex-1 flex flex-col overflow-hidden">
            <ChatWindow />
          </main>
        </div>
      </div>
    </ChatProvider>
  );
}
