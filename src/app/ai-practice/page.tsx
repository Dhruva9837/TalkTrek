"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Send, 
  Mic, 
  Volume2, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle,
  MessageSquare,
  ArrowLeft,
  Info
} from "lucide-react";
import Link from "next/link";
import { playTTS } from "@/utils/audio";

const scenarios = [
  { id: "restaurant", title: "Ordering Food", icon: "🍱", description: "Practice ordering at a Japanese Izakaya." },
  { id: "travel", title: "At the Airport", icon: "✈️", description: "Check in for your flight and ask for directions." },
  { id: "business", title: "Job Interview", icon: "💼", description: "Prepare for your dream job in Spanish." }
];

const initialMessages = [
  { 
    id: 1, 
    role: "assistant", 
    content: "いらっしゃいませ！何名様ですか？ (Irasshaimase! Nan-mei sama desu ka?)",
    translation: "Welcome! How many people?",
    correction: null
  }
];

export default function AIPractice() {
  const [selectedScenario, setSelectedScenario] = useState<any>(null);
  const [messages, setMessages] = useState(initialMessages);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const newMessage = {
  const handleSendMessage = async () => {
    if (!inputValue.trim() || isTyping) return;

    const userMessage = { 
      id: messages.length + 1,
      role: "user", 
      content: inputValue,
      translation: null,
      correction: null
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    try {
      const response = await fetch("http://localhost:5000/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scenario: selectedScenario,
          messages: [...messages, userMessage]
        }),
      });

      const data = await response.json();
      
      if (data.content) {
        setMessages(prev => [...prev, { 
          id: prev.length + 1,
          role: "assistant", 
          content: data.content,
          translation: data.translation || null,
          correction: data.correction || null
        }]);
      } else {
        throw new Error("Failed to get AI response");
      }
    } catch (error) {
      console.error("AI Practice Error:", error);
      setMessages(prev => [...prev, { 
        id: prev.length + 1,
        role: "assistant", 
        content: "I'm sorry, I'm having trouble connecting right now. Please make sure the backend is running!",
        translation: null,
        correction: null
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  if (!selectedScenario) {
    return (
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-display font-black">AI Conversation Partner</h1>
          <p className="text-foreground/60">Choose a scenario to start practicing your speaking skills.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {scenarios.map((scenario) => (
            <button
              key={scenario.id}
              onClick={() => setSelectedScenario(scenario)}
              className="bg-white dark:bg-zinc-950 p-8 rounded-[2.5rem] border border-border text-left hover:border-brand-500 hover:shadow-2xl hover:shadow-brand-500/10 transition-all group"
            >
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform">{scenario.icon}</div>
              <h3 className="text-xl font-bold mb-2">{scenario.title}</h3>
              <p className="text-sm text-foreground/60 leading-relaxed mb-6">{scenario.description}</p>
              <div className="flex items-center gap-2 text-brand-600 font-bold text-sm uppercase tracking-widest">
                Start Chat
                <ArrowLeft className="w-4 h-4 rotate-180 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          ))}
        </div>

        <div className="bg-brand-900 rounded-[2.5rem] p-10 text-white flex items-center justify-between overflow-hidden relative">
          <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/30 text-brand-100 text-xs font-bold uppercase tracking-widest border border-white/10">
              <Sparkles className="w-3 h-3" />
              Pro Feature
            </div>
            <h2 className="text-3xl font-display font-bold">Custom Scenarios</h2>
            <p className="text-brand-100/70 max-w-sm">Describe any situation, and our AI will create a personalized roleplay for you.</p>
            <button className="bg-white text-brand-900 px-6 py-3 rounded-xl font-bold hover:bg-brand-50 transition-colors">
              Unlock Custom AI
            </button>
          </div>
          <div className="hidden lg:block">
            <MessageSquare className="w-48 h-48 text-white/10 -rotate-12" />
          </div>
          <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-brand-500/20 blur-3xl rounded-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-12rem)] flex flex-col max-w-4xl mx-auto bg-white dark:bg-zinc-950 rounded-[3rem] shadow-2xl border border-border overflow-hidden">
      {/* Chat Header */}
      <div className="p-6 border-b border-border flex items-center justify-between bg-zinc-50/50 dark:bg-zinc-900/50">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setSelectedScenario(null)}
            className="p-2 hover:bg-white dark:hover:bg-zinc-800 rounded-xl transition-colors shadow-sm"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h3 className="font-bold flex items-center gap-2">
              {selectedScenario.icon} {selectedScenario.title}
              <span className="text-[10px] font-black uppercase tracking-tighter bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded leading-none">Live</span>
            </h3>
            <p className="text-xs text-foreground/40 font-medium">Practicing Japanese • Beginner Level</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="p-2 hover:bg-white dark:hover:bg-zinc-800 rounded-xl transition-colors shadow-sm text-foreground/40">
            <Info className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-8 space-y-8 scroll-smooth">
        {messages.map((msg) => (
          <motion.div 
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div className={`max-w-[80%] space-y-2 ${msg.role === "user" ? "items-end" : "items-start"}`}>
                  <div 
                    className={`max-w-[80%] rounded-3xl p-5 relative ${
                      msg.role === "user" 
                        ? "bg-brand-600 text-white" 
                        : "bg-white dark:bg-zinc-950 border border-border"
                    }`}
                  >
                    <p className="text-lg leading-relaxed">{msg.content}</p>
                    
                    {msg.role === "assistant" && (
                      <button 
                        onClick={() => playTTS(msg.content)}
                        className="absolute -right-12 top-2 p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-border text-foreground/40 hover:text-brand-600 hover:border-brand-200 transition-all shadow-sm"
                      >
                        <Volume2 className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                {msg.translation && (
                  <p className="mt-2 text-xs opacity-60 font-medium italic border-t border-white/10 pt-2">
                    {msg.translation}
                  </p>
                )}
                </button>
              </div>

              {msg.correction && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-4 rounded-2xl bg-orange-50 border border-orange-100 flex gap-3 shadow-sm"
                >
                  <AlertCircle className="w-5 h-5 text-orange-500 shrink-0" />
                  <div>
                    <p className="text-xs font-black uppercase text-orange-600 tracking-widest mb-1">Learning Tip</p>
                    <p className="text-sm text-orange-900 font-medium">{msg.correction.improved}</p>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-zinc-100 dark:bg-zinc-900 p-4 rounded-2xl rounded-tl-none">
              <div className="flex gap-1">
                {[1, 2, 3].map((i) => (
                  <motion.div 
                    key={i}
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.1 }}
                    className="w-1.5 h-1.5 bg-foreground/40 rounded-full"
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-8 border-t border-border bg-zinc-50/50 dark:bg-zinc-900/50">
        <div className="max-w-2xl mx-auto flex items-center gap-4">
          <button className="w-14 h-14 rounded-2xl bg-zinc-100 dark:bg-zinc-800 text-foreground/60 flex items-center justify-center hover:bg-brand-100 hover:text-brand-600 transition-all shadow-sm">
            <Mic className="w-6 h-6" />
          </button>
          
          <div className="flex-1 relative">
            <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Reply in Japanese..."
              className="w-full pl-6 pr-14 py-4 bg-white dark:bg-zinc-950 border-2 border-transparent focus:border-brand-500 rounded-2xl outline-hidden transition-all shadow-lg shadow-brand-500/5 font-medium"
            />
            <button 
              onClick={handleSend}
              disabled={!inputValue.trim()}
              className={`absolute right-2 top-2 w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                !inputValue.trim() 
                  ? "bg-zinc-100 text-zinc-400" 
                  : "bg-brand-600 text-white shadow-lg shadow-brand-500/25 hover:bg-brand-700"
              }`}
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
