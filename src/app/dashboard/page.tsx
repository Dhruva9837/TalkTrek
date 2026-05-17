"use client";

import { motion } from "framer-motion";
import { 
  Play, 
  Clock, 
  Star, 
  TrendingUp, 
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Lock,
  Zap,
  Sparkles,
  MessageSquare,
  Brain
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";

const courses = [
  { 
    id: "jp-1", 
    title: "Japanese Foundation", 
    progress: 65, 
    level: "Beginner", 
    lessons: "12/20",
    image: "🇯🇵"
  },
  { 
    id: "es-1", 
    title: "Spanish Mastery", 
    progress: 32, 
    level: "Intermediate", 
    lessons: "8/25",
    image: "🇪🇸"
  }
];

const dailyGoals = [
  { label: "Vocabulary", current: 8, target: 10, unit: "words" },
  { label: "Listening", current: 15, target: 20, unit: "mins" },
  { label: "Speaking", current: 3, target: 5, unit: "scenes" }
];

export default function Dashboard() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function fetchProfile() {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (user) {
        const { data, error } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", user.id)
          .single();
        
        if (data) setProfile(data);
      }
      setLoading(false);
    }
    
    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-10 h-10 border-2 border-zinc-200 border-t-zinc-900 dark:border-zinc-700 dark:border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-20 px-6 pt-10 text-zinc-900 dark:text-white">
      {/* Welcome & Stats */}
      <section className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 border border-zinc-200 dark:border-zinc-800 rounded-xl p-8 bg-white dark:bg-zinc-900/50">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Daily Update
            </span>
            
            <h1 className="text-3xl font-bold tracking-tight">
              Good morning, {profile?.full_name?.split(' ')[0] || "Learner"}! 👋
            </h1>
            
            <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed max-w-xl">
              You're on a <span className="text-zinc-900 dark:text-white font-medium">{profile?.streak || 0}-day streak</span>. Keep pushing to reach your daily goal and maintain consistency.
            </p>
            
            <div className="flex flex-wrap gap-3 pt-2">
              <Link 
                href="/lessons/current" 
                className="inline-flex items-center gap-2 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-5 py-2.5 rounded-md text-sm font-medium hover:bg-zinc-700 dark:hover:bg-zinc-100 transition-all"
              >
                <Play className="w-4 h-4 fill-current" />
                Resume Lesson
              </Link>
              <button className="inline-flex items-center gap-2 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 px-5 py-2.5 rounded-md text-sm font-medium hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all">
                Weekly Plan
              </button>
            </div>
          </div>
        </div>

        <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 bg-white dark:bg-zinc-900/50 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-sm uppercase tracking-wider text-zinc-400">Daily Goals</h3>
              <Star className="w-4 h-4 text-zinc-400" />
            </div>
            
            <div className="space-y-5">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-zinc-500">XP Progress</span>
                  <span className="text-zinc-900 dark:text-white">{profile?.xp || 0}/{profile?.daily_goal_xp || 50} XP</span>
                </div>
                <div className="h-1.5 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-zinc-900 dark:bg-white transition-all duration-500"
                    style={{ width: `${Math.min(((profile?.xp || 0) / (profile?.daily_goal_xp || 50)) * 100, 100)}%` }}
                  />
                </div>
              </div>
              
              {dailyGoals.map((goal) => (
                <div key={goal.label} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-zinc-500">{goal.label}</span>
                    <span className="text-zinc-900 dark:text-white">{goal.current}/{goal.target} {goal.unit}</span>
                  </div>
                  <div className="h-1.5 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-zinc-900 dark:bg-white transition-all duration-500"
                      style={{ width: `${(goal.current / goal.target) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <button className="mt-6 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-white flex items-center gap-1 group transition-colors">
            View Detailed Analysis
            <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </section>

      {/* Course Progress */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold tracking-tight">My Courses</h2>
          <Link href="/courses" className="text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors">
            View All
          </Link>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          {courses.map((course) => (
            <div 
              key={course.id}
              className="border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 bg-white dark:bg-zinc-900/50 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors group relative"
            >
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 bg-zinc-100 dark:bg-zinc-800 rounded-md flex items-center justify-center text-2xl">
                  {course.image}
                </div>
                
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-zinc-400">{course.level}</span>
                    <span className="text-xs font-medium text-zinc-500">{course.lessons} Lessons</span>
                  </div>
                  <h3 className="font-bold text-base">{course.title}</h3>
                  
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-1 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-zinc-900 dark:bg-white transition-all duration-500" 
                        style={{ width: `${course.progress}%` }} 
                      />
                    </div>
                    <span className="text-xs font-medium text-zinc-500">{course.progress}%</span>
                  </div>
                </div>

                <Link 
                  href={`/lessons/${course.id}`}
                  className="w-9 h-9 rounded-md border border-zinc-200 dark:border-zinc-700 flex items-center justify-center group-hover:bg-zinc-900 dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-zinc-900 transition-all"
                >
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Suggested & Challenges */}
      <div className="grid lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-bold tracking-tight">Recommended for You</h2>
          <div className="space-y-3">
            {[
              { title: "Ordering Food in Tokyo", type: "AI Roleplay", icon: MessageSquare, duration: "10 min", xp: "+50 XP" },
              { title: "Essential Kanji: Level 2", type: "Vocabulary", icon: BookOpen, duration: "15 min", xp: "+30 XP" },
              { title: "Past Tense in Spanish", type: "Grammar", icon: TrendingUp, duration: "20 min", xp: "+45 XP" }
            ].map((item, i) => (
              <div 
                key={i}
                className="border border-zinc-200 dark:border-zinc-800 rounded-xl p-4 bg-white dark:bg-zinc-900/50 flex items-center justify-between hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-md border border-zinc-100 dark:border-zinc-800 flex items-center justify-center text-zinc-500">
                    <item.icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">{item.title}</h4>
                    <div className="flex items-center gap-3 text-xs text-zinc-400 font-medium">
                      <span>{item.type}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {item.duration}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xs font-bold text-emerald-600">{item.xp}</span>
                  <div className="w-8 h-8 rounded-md border border-zinc-200 dark:border-zinc-700 flex items-center justify-center group-hover:bg-zinc-900 dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-zinc-900 transition-all">
                    <Play className="w-3 h-3 fill-current ml-0.5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight">Smart Review</h2>
          <Link href="/review" className="block group">
            <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 bg-white dark:bg-zinc-900/50 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors flex flex-col h-full justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-md border border-zinc-100 dark:border-zinc-800 flex items-center justify-center text-zinc-500">
                    <Brain className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-medium text-zinc-400">Spaced Repetition</span>
                </div>
                <h3 className="font-bold text-base mb-1">Flashcard Sprint</h3>
                <p className="text-zinc-500 dark:text-zinc-400 text-xs font-medium leading-relaxed">Keep your vocabulary sharp with your personalized review session.</p>
              </div>
              
              <div className="mt-5 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-zinc-900 dark:bg-white rounded-full" />
                  <span className="text-xs font-medium text-zinc-900 dark:text-white">Review Due Today</span>
                </div>
                <div className="w-8 h-8 rounded-md border border-zinc-200 dark:border-zinc-700 flex items-center justify-center group-hover:bg-zinc-900 dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-zinc-900 transition-all">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </Link>

          <h2 className="text-xl font-bold tracking-tight pt-2">Daily Challenge</h2>
          <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 bg-zinc-950 text-white flex flex-col h-full justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 rounded-md bg-white/10 flex items-center justify-center">
                  <Zap className="w-3.5 h-3.5 fill-white text-white" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Blitz Mode</span>
              </div>
              <h3 className="font-bold text-base mb-1">Weekend Sprint</h3>
              <p className="text-zinc-400 text-xs font-medium leading-relaxed">Complete 5 lessons today to earn double XP and a rare badge.</p>
            </div>
            
            <div className="mt-5 space-y-3">
              <div className="flex justify-between text-xs font-medium text-zinc-500">
                <span>Progress</span>
                <span>2/5 Done</span>
              </div>
              <div className="h-1 w-full bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-white" style={{ width: "40%" }} />
              </div>
              <button className="w-full bg-white text-zinc-900 py-2 rounded-md text-sm font-medium hover:bg-zinc-200 transition-colors">
                Start Sprint
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
