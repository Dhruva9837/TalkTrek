"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, 
  ChevronRight, 
  Volume2, 
  CheckCircle2, 
  AlertCircle,
  HelpCircle,
  Trophy,
  Sparkles
} from "lucide-react";
import Link from "next/link";
import { createClient } from "@/utils/supabase/client";
import { playTTS } from "@/utils/audio";

// Dummy lesson data
const lessonData = {
  id: "jp-1",
  title: "Basic Greetings",
  language: "Japanese",
  slides: [
    {
      type: "vocabulary",
      word: "こんにちは",
      romaji: "Konnichiwa",
      translation: "Hello",
      example: "こんにちは、元気ですか？",
      exampleTranslation: "Hello, how are you?",
      audio: "/audio/konnichiwa.mp3"
    },
    {
      type: "translate",
      question: "Translate this sentence:",
      sentence: "Hello, how are you?",
      options: ["こんにちは", "さようなら", "ありがとう", "すみません"],
      correct: "こんにちは"
    },
    {
      type: "matching",
      pairs: [
        { foreign: "ありがとう", native: "Thank you" },
        { foreign: "さようなら", native: "Goodbye" },
        { foreign: "はい", native: "Yes" }
      ]
    }
  ]
};

export default function LessonEngine() {
  const router = useRouter();
  const params = useParams();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [progress, setProgress] = useState(0);
  const [showSummary, setShowSummary] = useState(false);

  const currentSlide = lessonData.slides[currentIndex];

  useEffect(() => {
    setProgress(((currentIndex) / lessonData.slides.length) * 100);
  }, [currentIndex]);

  const handleCheck = () => {
    if (currentSlide.type === "vocabulary") {
      handleNext();
      return;
    }

    if (currentSlide.type === "translate") {
      if (selectedOption === currentSlide.correct) {
        setIsCorrect(true);
      } else {
        setIsCorrect(false);
      }
    }

    if (currentSlide.type === "matching") {
      // Simple matching logic for MVP
      setIsCorrect(true);
    }
  };

  const handleNext = async () => {
    if (currentIndex < lessonData.slides.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
      setIsCorrect(null);
    } else {
      setProgress(100);
      setShowSummary(true);
      
      // Save progress to Supabase
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      
      if (user) {
        // Increment XP in profile
        const { data: profile } = await supabase
          .from("profiles")
          .select("xp")
          .eq("id", user.id)
          .single();
        
        await supabase
          .from("profiles")
          .update({ xp: (profile?.xp || 0) + 50 })
          .eq("id", user.id);
          
        // Insert into user_progress
        await supabase
          .from("user_progress")
          .upsert({ 
            user_id: user.id, 
            lesson_id: params.id as string,
            status: 'completed',
            score: 100
          });
      }
    }
  };

  if (showSummary) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6 relative overflow-hidden">
        {/* Confetti Particles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ 
                opacity: 0, 
                x: "50%", 
                y: "50%",
                rotate: 0,
                scale: 0 
              }}
              animate={{ 
                opacity: [0, 1, 0], 
                x: `${Math.random() * 100}%`, 
                y: `${Math.random() * 100}%`,
                rotate: Math.random() * 360,
                scale: Math.random() * 1.5 + 0.5
              }}
              transition={{ 
                duration: Math.random() * 2 + 2, 
                repeat: Infinity,
                delay: Math.random() * 2
              }}
              className={`absolute w-4 h-4 rounded-full ${
                ["bg-brand-500", "bg-accent-rose", "bg-accent-amber", "bg-accent-violet"][i % 4]
              }`}
            />
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          className="max-w-md w-full glass rounded-[3.5rem] p-12 text-center shadow-3xl border-white/40 relative z-10"
        >
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 10, -10, 0] 
            }}
            transition={{ duration: 0.5, repeat: 2 }}
            className="w-28 h-28 bg-accent-amber rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-amber-500/40 border-4 border-white"
          >
            <Trophy className="w-14 h-14 text-white fill-white" />
          </motion.div>

          <div className="space-y-2 mb-8">
            <motion.h1 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl font-display font-black text-gradient"
            >
              Lesson Mastered!
            </motion.h1>
            <p className="text-foreground/60 font-medium">You've unlocked the <span className="text-brand-600 font-bold">Greetings Badge</span>.</p>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-2 gap-4 mb-10"
          >
            <div className="p-5 rounded-3xl bg-zinc-50 dark:bg-zinc-900 border border-border">
              <p className="text-[10px] font-black uppercase text-foreground/40 mb-1 tracking-widest">Experience</p>
              <p className="text-3xl font-black text-brand-600">+50 XP</p>
            </div>
            <div className="p-5 rounded-3xl bg-zinc-50 dark:bg-zinc-900 border border-border">
              <p className="text-[10px] font-black uppercase text-foreground/40 mb-1 tracking-widest">Streak</p>
              <p className="text-3xl font-black text-accent-rose">7 Days</p>
            </div>
          </motion.div>

          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => router.push("/dashboard")}
            className="w-full bg-brand-600 text-white py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-brand-700 transition-all shadow-2xl shadow-brand-500/25 flex items-center justify-center gap-2 group"
          >
            Continue Journey
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>
      </div>
    );
  }


  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Lesson Header */}
      <header className="px-6 py-6 flex items-center gap-6 max-w-4xl mx-auto w-full">
        <button 
          onClick={() => router.push("/dashboard")}
          className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-xl transition-colors"
        >
          <X className="w-6 h-6 text-foreground/40" />
        </button>
        <div className="flex-1 h-3 bg-zinc-100 dark:bg-zinc-900 rounded-full overflow-hidden border border-border">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="h-full bg-linear-to-r from-brand-600 to-accent-violet"
          />
        </div>
        <div className="flex items-center gap-2 text-foreground/40">
          <HelpCircle className="w-6 h-6" />
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              {currentSlide.type === "vocabulary" && (
                <div className="flex flex-col items-center gap-8 py-10">
                  <div className="relative group">
                    <div className="absolute inset-0 bg-brand-500/20 blur-3xl rounded-full scale-150 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <button 
                      onClick={() => playTTS(currentSlide.word)}
                      className="relative w-32 h-32 bg-brand-600 text-white rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-brand-500/40 hover:scale-105 active:scale-95 transition-all group"
                    >
                      <Volume2 className="w-12 h-12 group-hover:animate-pulse" />
                      <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-accent-amber rounded-xl flex items-center justify-center border-4 border-white dark:border-zinc-950">
                        <Sparkles className="w-4 h-4 text-white" />
                      </div>
                    </button>
                    <p className="text-sm text-foreground/40 mt-2">{currentSlide.exampleTranslation}</p>
                  </div>
                </div>
              )}

              {currentSlide.type === "translate" && (
                <div className="space-y-12">
                  <div className="space-y-4">
                    <h2 className="text-3xl font-display font-bold text-center">{currentSlide.question}</h2>
                    <div className="p-8 rounded-3xl bg-zinc-50 dark:bg-zinc-950 border border-border text-center relative group">
                      <button className="absolute top-4 right-4 text-brand-600 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Volume2 className="w-5 h-5" />
                      </button>
                      <p className="text-2xl font-bold">{currentSlide.sentence}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {currentSlide.options.map((option: string) => (
                      <button
                        key={option}
                        onClick={() => setSelectedOption(option)}
                        disabled={isCorrect !== null}
                        className={`p-6 rounded-2xl border-2 text-xl font-bold transition-all ${
                          selectedOption === option 
                            ? isCorrect === true 
                              ? "border-emerald-500 bg-emerald-50 text-emerald-700" 
                              : isCorrect === false
                                ? "border-rose-500 bg-rose-50 text-rose-700"
                                : "border-brand-600 bg-brand-50 text-brand-700"
                            : "border-border hover:border-brand-200 hover:bg-zinc-50"
                        } ${isCorrect !== null && option === currentSlide.correct && option !== selectedOption ? "border-emerald-500 bg-emerald-50 text-emerald-700" : ""}`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {currentSlide.type === "matching" && (
                <div className="space-y-12 text-center">
                   <h2 className="text-3xl font-display font-bold">Match the pairs</h2>
                   <div className="flex justify-center gap-12">
                      <div className="space-y-4 flex-1">
                        {currentSlide.pairs.map((p: any) => (
                          <div key={p.foreign} className="p-4 border-2 border-border rounded-xl font-bold text-lg hover:bg-zinc-50 transition-colors cursor-pointer">
                            {p.foreign}
                          </div>
                        ))}
                      </div>
                      <div className="space-y-4 flex-1">
                        {currentSlide.pairs.map((p: any) => (
                          <div key={p.native} className="p-4 border-2 border-border rounded-xl font-bold text-lg hover:bg-zinc-50 transition-colors cursor-pointer">
                            {p.native}
                          </div>
                        ))}
                      </div>
                   </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Action Bar */}
      <footer className={`p-8 border-t border-border transition-colors duration-500 ${
        isCorrect === true ? "bg-emerald-50 border-emerald-200" : 
        isCorrect === false ? "bg-rose-50 border-rose-200" : 
        "bg-white dark:bg-zinc-950"
      }`}>
        <div className="max-w-2xl mx-auto flex items-center justify-between gap-8">
          <div className="flex-1">
            <AnimatePresence>
              {isCorrect === true && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3 text-emerald-700"
                >
                  <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-black text-lg">Amazing job!</p>
                    <p className="text-sm font-medium">You got it exactly right.</p>
                  </div>
                </motion.div>
              )}
              {isCorrect === false && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3 text-rose-700"
                >
                  <div className="w-10 h-10 rounded-full bg-rose-500 flex items-center justify-center shrink-0">
                    <AlertCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-black text-lg">Not quite...</p>
                    <p className="text-sm font-medium">Correct answer: <span className="font-bold underline">{currentSlide.correct}</span></p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {isCorrect === null ? (
            <button
              onClick={handleCheck}
              disabled={currentSlide.type !== "vocabulary" && !selectedOption}
              className={`px-12 py-4 rounded-2xl font-bold transition-all shadow-xl ${
                currentSlide.type !== "vocabulary" && !selectedOption
                  ? "bg-zinc-200 text-zinc-400 cursor-not-allowed shadow-none"
                  : "bg-brand-600 text-white hover:bg-brand-700 shadow-brand-500/25"
              }`}
            >
              Check Answer
            </button>
          ) : (
            <button
              onClick={handleNext}
              className={`px-12 py-4 rounded-2xl font-bold transition-all shadow-xl ${
                isCorrect ? "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/25" : "bg-rose-600 hover:bg-rose-700 shadow-rose-500/25"
              } text-white`}
            >
              Continue
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}
