"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronLeft, 
  RotateCcw, 
  CheckCircle2, 
  AlertCircle,
  Brain,
  ArrowRight
} from "lucide-react";
import Link from "next/link";
import { createClient } from "@/utils/supabase/client";
import { calculateNextReview, getNextReviewDate } from "@/utils/srs";

export default function ReviewPage() {
  const [cards, setCards] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [loading, setLoading] = useState(true);
  const [completed, setCompleted] = useState(false);
  
  const supabase = createClient();

  useEffect(() => {
    async function fetchReviewCards() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // Fetch cards due for review
      const { data, error } = await supabase
        .from("user_vocabulary")
        .select(`
          *,
          vocabulary (*)
        `)
        .eq("user_id", user.id)
        .lte("next_review_at", new Date().toISOString());

      if (data) setCards(data);
      setLoading(false);
    }

    fetchReviewCards();
  }, []);

  const handleReview = async (quality: number) => {
    const card = cards[currentIndex];
    const newStats = calculateNextReview(quality, {
      mastery_level: card.mastery_level,
      interval_days: card.interval_days,
      easiness_factor: Number(card.easiness_factor)
    });

    // Update DB
    await supabase
      .from("user_vocabulary")
      .update({
        mastery_level: newStats.mastery_level,
        interval_days: newStats.interval_days,
        easiness_factor: newStats.easiness_factor,
        last_reviewed_at: new Date().toISOString(),
        next_review_at: getNextReviewDate(newStats.interval_days).toISOString()
      })
      .eq("id", card.id);

    // Next Card
    if (currentIndex < cards.length - 1) {
      setIsFlipped(false);
      setTimeout(() => setCurrentIndex(prev => prev + 1), 300);
    } else {
      setCompleted(true);
    }
  };

  if (loading) return <div className="flex items-center justify-center min-h-screen"><div className="w-12 h-12 border-4 border-brand-600 border-t-transparent rounded-full animate-spin" /></div>;

  if (cards.length === 0 || completed) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center">
        <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-8">
          <CheckCircle2 className="w-12 h-12" />
        </div>
        <h1 className="text-4xl font-display font-black mb-4">You're all caught up!</h1>
        <p className="text-foreground/60 mb-10 max-w-sm">Great job keeping your memory sharp. Check back later for more reviews.</p>
        <Link href="/dashboard" className="bg-brand-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-brand-700 transition-all shadow-xl">
          Back to Dashboard
        </Link>
      </div>
    );
  }

  const currentCard = cards[currentIndex].vocabulary;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="p-6 flex items-center justify-between max-w-2xl mx-auto w-full">
        <Link href="/dashboard" className="p-2 hover:bg-zinc-100 rounded-xl transition-colors">
          <ChevronLeft className="w-6 h-6 text-foreground/40" />
        </Link>
        <div className="flex items-center gap-2">
          <Brain className="w-5 h-5 text-brand-600" />
          <span className="font-bold text-sm">{currentIndex + 1} / {cards.length} Cards</span>
        </div>
        <div className="w-10 h-10" />
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-6 gap-12">
        <div className="w-full max-w-md perspective-1000 aspect-[3/4]">
          <motion.div 
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="relative w-full h-full preserve-3d cursor-pointer"
            onClick={() => setIsFlipped(!isFlipped)}
          >
            {/* Front */}
            <div className="absolute inset-0 backface-hidden bg-white dark:bg-zinc-950 rounded-[3rem] border-4 border-zinc-100 dark:border-zinc-900 flex flex-col items-center justify-center p-12 text-center shadow-2xl">
              <span className="text-xs font-black uppercase tracking-widest text-brand-600 mb-4">{currentCard.language_code}</span>
              <h2 className="text-5xl font-display font-black mb-2">{currentCard.word}</h2>
              {currentCard.romaji && <p className="text-xl text-foreground/40 italic font-medium">{currentCard.romaji}</p>}
              <p className="mt-auto text-xs font-bold text-foreground/20">Click to flip</p>
            </div>

            {/* Back */}
            <div className="absolute inset-0 backface-hidden bg-brand-600 rounded-[3rem] flex flex-col items-center justify-center p-12 text-center text-white shadow-2xl rotate-y-180">
               <span className="text-xs font-black uppercase tracking-widest text-brand-200 mb-4">Translation</span>
               <h2 className="text-4xl font-bold mb-8">{currentCard.translation}</h2>
               {currentCard.example_sentence && (
                 <div className="bg-black/10 p-6 rounded-2xl border border-white/10 backdrop-blur-sm">
                   <p className="text-sm italic leading-relaxed">"{currentCard.example_sentence}"</p>
                 </div>
               )}
               <p className="mt-auto text-xs font-bold text-white/40">Click to flip back</p>
            </div>
          </motion.div>
        </div>

        <AnimatePresence>
          {isFlipped && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full max-w-2xl grid grid-cols-5 gap-3"
            >
              {[1, 2, 3, 4, 5].map((q) => (
                <button 
                  key={q}
                  onClick={() => handleReview(q)}
                  className={`py-6 rounded-2xl font-black text-xl transition-all border-2 ${
                    q === 1 ? "bg-rose-50 border-rose-200 text-rose-600" :
                    q === 5 ? "bg-emerald-50 border-emerald-200 text-emerald-600" :
                    "bg-zinc-50 border-border text-foreground/60"
                  } hover:scale-105 active:scale-95`}
                >
                  {q}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
        {!isFlipped && (
          <div className="text-foreground/40 text-sm font-medium animate-bounce flex items-center gap-2">
            Flip card to rate your recall <ArrowRight className="w-4 h-4" />
          </div>
        )}
      </main>
    </div>
  );
}
