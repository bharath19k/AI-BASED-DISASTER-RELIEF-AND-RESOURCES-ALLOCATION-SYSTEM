import React, { useState } from "react";
import { MessageSquare, X, Send, Bot, Sparkles } from "lucide-react";
import { apiAI } from "../../services/api";

export const ChatbotWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Greetings. I am the ReliefOps Virtual Operations Assistant. How may I assist with disaster protocol, shelter lookups, or SOS reporting?" }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input;
    setInput("");
    setMessages((prev) => [...prev, { sender: "user", text: userText }]);
    setIsLoading(true);

    try {
      const res = await apiAI.chatbot(userText, messages);
      setMessages((prev) => [...prev, { sender: "bot", text: res.response || "No response received." }]);
    } catch (err) {
      setMessages((prev) => [...prev, { sender: "bot", text: "Emergency Response Network busy. Please consult NDMA helpline 1078." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-body">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 px-4 py-3 rounded-full bg-[#0E1726] text-white font-heading font-extrabold text-xs shadow-2xl border border-white/20 glow-cyan hover:brightness-110 active:scale-95 transition-all cursor-pointer"
        >
          <Bot className="w-5 h-5 text-[#00B4D8] animate-pulse" />
          <span>ReliefOps Smart Assistant</span>
        </button>
      ) : (
        <div className="w-80 sm:w-96 bg-[#17263B] text-white rounded-3xl shadow-2xl border border-white/10 overflow-hidden flex flex-col h-[480px]">
          
          <div className="p-4 bg-[#0E1726] border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#00B4D8]" />
              <h4 className="text-xs font-heading font-extrabold text-white">Emergency Smart Assistant</h4>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-1 text-slate-400 hover:text-white cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl text-xs font-body leading-relaxed ${
                    m.sender === "user"
                      ? "bg-[#00B4D8] text-[#0E1726] font-semibold"
                      : "bg-[#0E1726] text-slate-200 border border-white/10"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="p-3 rounded-2xl bg-[#0E1726] text-[#00B4D8] text-xs font-tech animate-pulse">
                  Analyzing Disaster Matrix...
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSend} className="p-3 bg-[#0E1726] border-t border-white/10 flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#00B4D8]"
              placeholder="Ask disaster response question..."
            />
            <button
              type="submit"
              className="p-2 rounded-xl bg-[#00B4D8] text-[#0E1726] hover:brightness-110 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}
    </div>
  );
};
