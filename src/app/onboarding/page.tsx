"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Globe, 
  ChevronRight, 
  ChevronLeft, 
  Target, 
  BarChart3, 
  CheckCircle2,
  Clock,
  Zap,
  Flame
} from "lucide-react";
import Link from "next/link";
import { createClient } from "@/utils/supabase/client";

const steps = [
  { id: "language", title: "I want to learn..." },
  { id: "level", title: "My current level is..." },
  { id: "goal", title: "My daily goal is..." }
];

const languages = [
  { id: "es", name: "Spanish", flag: "🇪🇸", color: "bg-orange-500" },
  { id: "jp", name: "Japanese", flag: "🇯🇵", color: "bg-red-500" },
  { id: "kr", name: "Korean", flag: "🇰🇷", color: "bg-blue-500" },
  { id: "fr", name: "French", flag: "🇫🇷", color: "bg-indigo-500" },
  { id: "en", name: "English", flag: "🇺🇸", color: "bg-cyan-500" },
];

const levels = [
  { id: "beginner", name: "Beginner", description: "I'm just starting out", icon: <Zap className="w-5 h-5" /> },
  { id: "intermediate", name: "Intermediate", description: "I know the basics", icon: <BarChart3 className="w-5 h-5" /> },
  { id: "advanced", name: "Advanced", description: "I can hold conversations", icon: <Target className="w-5 h-5" /> }
];

const goals = [
  { id: "casual", name: "Casual", time: "5 min / day", icon: <Clock className="w-5 h-5" /> },
  { id: "regular", name: "Regular", time: "15 min / day", icon: <Flame className="w-5 h-5 text-orange-500" /> },
  { id: "serious", name: "Serious", time: "30 min / day", icon: <Zap className="w-5 h-5 text-accent-amber" /> }
];

export default function Onboarding() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [selections, setSelections] = useState({
    language: "",
    level: "",
    goal: ""
  });

  const supabase = createClient();

  const handleNext = async () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Save onboarding data to Supabase
      const { data: { user } } = await supabase.auth.getUser();
      
      if (user) {
        // Map goal to XP (Casual: 20, Regular: 50, Serious: 100)
        const xpGoalMap: Record<string, number> = {
          casual: 20,
          regular: 50,
          serious: 100
        };

        await supabase
          .from("profiles")
          .update({
            preferred_language: selections.language,
            level: selections.level,
            daily_goal_xp: xpGoalMap[selections.goal] || 50
          })
          .eq("id", user.id);
      }
      
      router.push("/dashboard");
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const updateSelection = (field: string, value: string) => {
    setSelections({ ...selections, [field]: value });
  };

  const isNextDisabled = () => {
    if (currentStep === 0) return !selections.language;
    if (currentStep === 1) return !selections.level;
    if (currentStep === 2) return !selections.goal;
    return false;
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="px-6 py-6 border-b border-border flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
            <Globe className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-display font-bold text-gradient">LinguaFlow</span>
        </Link>
        <div className="flex gap-2">
          {steps.map((step, i) => (
            <div 
              key={step.id}
              className={`h-2 w-12 rounded-full transition-all duration-500 ${
                i <= currentStep ? "bg-brand-600" : "bg-zinc-200 dark:bg-zinc-800"
              }`}
            />
          ))}
        </div>
        <button 
          onClick={() => router.push("/dashboard")}
          className="text-sm font-medium text-foreground/60 hover:text-foreground"
        >
          Skip
        </button>
      </header>

      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              <div className="text-center">
                <h1 className="text-3xl font-display font-bold mb-2">
                  {steps[currentStep].title}
                </h1>
                <p className="text-foreground/60">Step {currentStep + 1} of 3</p>
              </div>

              {/* Step 1: Language Selection */}
              {currentStep === 0 && (
                <div className="grid grid-cols-2 gap-4">
                  {languages.map((lang) => (
                    <button
                      key={lang.id}
                      onClick={() => updateSelection("language", lang.id)}
                      className={`p-6 rounded-3xl border-2 transition-all flex flex-col items-center gap-4 group ${
                        selections.language === lang.id 
                          ? "border-brand-600 bg-brand-50 shadow-lg shadow-brand-500/10" 
                          : "border-border hover:border-brand-200 hover:bg-zinc-50"
                      }`}
                    >
                      <span className="text-5xl group-hover:scale-110 transition-transform">{lang.flag}</span>
                      <span className="font-bold text-lg">{lang.name}</span>
                      {selections.language === lang.id && (
                        <div className="absolute top-4 right-4 text-brand-600">
                          <CheckCircle2 className="w-6 h-6 fill-brand-600 text-white" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              )}

              {/* Step 2: Level Selection */}
              {currentStep === 1 && (
                <div className="space-y-4">
                  {levels.map((level) => (
                    <button
                      key={level.id}
                      onClick={() => updateSelection("level", level.id)}
                      className={`w-full p-6 rounded-2xl border-2 transition-all flex items-center gap-6 text-left group ${
                        selections.level === level.id 
                          ? "border-brand-600 bg-brand-50 shadow-lg shadow-brand-500/10" 
                          : "border-border hover:border-brand-200 hover:bg-zinc-50"
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                        selections.level === level.id ? "bg-brand-600 text-white" : "bg-zinc-100 group-hover:bg-brand-100 group-hover:text-brand-600"
                      }`}>
                        {level.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-lg">{level.name}</h3>
                        <p className="text-sm text-foreground/60">{level.description}</p>
                      </div>
                      {selections.level === level.id && (
                        <CheckCircle2 className="w-6 h-6 fill-brand-600 text-white" />
                      )}
                    </button>
                  ))}
                </div>
              )}

              {/* Step 3: Goal Selection */}
              {currentStep === 2 && (
                <div className="space-y-4">
                  {goals.map((goal) => (
                    <button
                      key={goal.id}
                      onClick={() => updateSelection("goal", goal.id)}
                      className={`w-full p-6 rounded-2xl border-2 transition-all flex items-center gap-6 text-left group ${
                        selections.goal === goal.id 
                          ? "border-brand-600 bg-brand-50 shadow-lg shadow-brand-500/10" 
                          : "border-border hover:border-brand-200 hover:bg-zinc-50"
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                        selections.goal === goal.id ? "bg-brand-600 text-white" : "bg-zinc-100 group-hover:bg-brand-100 group-hover:text-brand-600"
                      }`}>
                        {goal.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-lg">{goal.name}</h3>
                        <p className="text-sm text-foreground/60">{goal.time}</p>
                      </div>
                      {selections.goal === goal.id && (
                        <CheckCircle2 className="w-6 h-6 fill-brand-600 text-white" />
                      )}
                    </button>
                  ))}
                  <div className="mt-8 p-6 rounded-2xl bg-brand-600 text-white flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                      <Target className="w-6 h-6" />
                    </div>
                    <p className="text-sm font-medium">
                      Setting a goal helps you stay consistent. You can change this anytime!
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Footer Navigation */}
      <footer className="p-6 border-t border-border bg-zinc-50 dark:bg-zinc-900/50">
        <div className="max-w-xl mx-auto flex items-center justify-between gap-4">
          <button
            onClick={handleBack}
            disabled={currentStep === 0}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-colors ${
              currentStep === 0 ? "text-zinc-300 cursor-not-allowed" : "text-foreground hover:bg-zinc-100"
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
            Back
          </button>
          
          <button
            onClick={handleNext}
            disabled={isNextDisabled()}
            className={`flex-1 flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold transition-all shadow-xl ${
              isNextDisabled() 
                ? "bg-zinc-200 text-zinc-400 cursor-not-allowed shadow-none" 
                : "bg-brand-600 text-white hover:bg-brand-700 shadow-brand-500/25"
            }`}
          >
            {currentStep === steps.length - 1 ? "Finish Setup" : "Continue"}
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </footer>
    </div>
  );
}
