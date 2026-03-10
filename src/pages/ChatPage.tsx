import { useState, useRef, useEffect } from "react";
import AppLayout from "@/components/AppLayout";
import { ChatMessage } from "@/types";
import { botResponses } from "@/data/mockData";
import { motion } from "framer-motion";
import { Send, MessageCircle, Bot, User } from "lucide-react";

function getBotResponse(question: string): string {
  const q = question.toLowerCase();
  if (q.includes("dsa") || q.includes("data structure") || q.includes("algorithm")) return botResponses.dsa;
  if (q.includes("interview") || q.includes("prepare")) return botResponses.interview;
  if (q.includes("react") || q.includes("frontend")) return botResponses.react;
  if (q.includes("python")) return botResponses.python;
  if (q.includes("roadmap") || q.includes("plan") || q.includes("month")) return botResponses.roadmap;
  return botResponses.default;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: "0", role: "bot", content: "Hi! 👋 I'm your SkillBridge AI assistant. Ask me about coding, your roadmap, interview prep, or any tech topic!", timestamp: new Date() },
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg: ChatMessage = { id: Date.now().toString(), role: "user", content: input, timestamp: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    setTimeout(() => {
      const botMsg: ChatMessage = { id: (Date.now() + 1).toString(), role: "bot", content: getBotResponse(input), timestamp: new Date() };
      setMessages((prev) => [...prev, botMsg]);
    }, 600);
  };

  return (
    <AppLayout>
      <div className="flex flex-col h-[calc(100vh-7rem)] md:h-[calc(100vh-4rem)]">
        <div className="mb-4">
          <h1 className="font-display text-2xl font-bold flex items-center gap-2">
            <MessageCircle className="h-6 w-6 text-accent" /> AI Doubt Solver
          </h1>
          <p className="text-muted-foreground text-sm mt-1">Ask coding doubts, roadmap questions, or interview tips</p>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 ${msg.role === "user" ? "justify-end" : ""}`}
            >
              {msg.role === "bot" && (
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/10">
                  <Bot className="h-4 w-4 text-accent" />
                </div>
              )}
              <div className={`max-w-[85%] md:max-w-[70%] rounded-2xl px-4 py-3 text-sm ${
                msg.role === "user"
                  ? "bg-accent text-accent-foreground rounded-br-sm"
                  : "bg-secondary rounded-bl-sm"
              }`}>
                <p className="whitespace-pre-wrap">{msg.content}</p>
              </div>
              {msg.role === "user" && (
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary">
                  <User className="h-4 w-4 text-primary-foreground" />
                </div>
              )}
            </motion.div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="mt-3 flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask about DSA, interviews, React, Python..."
            className="flex-1 px-4 py-3 rounded-xl border border-input bg-card text-sm focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <button
            onClick={handleSend}
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-accent-foreground hover:opacity-90 transition-opacity shrink-0"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>

        {/* Quick suggestions */}
        <div className="flex flex-wrap gap-2 mt-2">
          {["What is DSA?", "Interview tips", "React roadmap", "Python basics"].map((q) => (
            <button
              key={q}
              onClick={() => { setInput(q); }}
              className="text-xs bg-secondary px-3 py-1.5 rounded-full hover:bg-accent/10 transition-colors"
            >
              {q}
            </button>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
