"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { 
  Trophy, 
  Medal, 
  Zap, 
  TrendingUp, 
  ChevronRight,
  Sparkles,
  Crown
} from "lucide-react";
import { createClient } from "@/utils/supabase/client";

const leagues = [
  { id: "bronze", name: "Bronze League", color: "text-orange-400", bg: "bg-orange-500/10" },
  { id: "silver", name: "Silver League", color: "text-zinc-400", bg: "bg-zinc-500/10" },
  { id: "gold", name: "Gold League", color: "text-amber-400", bg: "bg-amber-500/10" },
];

export default function Leaderboard() {
  const [users, setUsers] = useState<any[]>([]);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  const supabase = createClient();

  useEffect(() => {
    async function fetchLeaderboard() {
      const { data: { user } } = await supabase.auth.getUser();
      
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .order("xp", { ascending: false })
        .limit(20);

      if (data) {
        setUsers(data);
        if (user) {
          const current = data.find(u => u.id === user.id);
          setCurrentUser(current);
        }
      }
      setLoading(false);
    }
    fetchLeaderboard();
  }, []);

  if (loading) return <div className="flex items-center justify-center min-h-[60vh]"><div className="w-10 h-10 border-4 border-brand-600 border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div className="max-w-4xl mx-auto space-y-10 pb-20">
      {/* Header */}
      <section className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 text-amber-600 text-xs font-black uppercase tracking-widest border border-amber-200">
          <Crown className="w-4 h-4 fill-amber-600" />
          Gold League
        </div>
        <h1 className="text-4xl lg:text-5xl font-display font-black">Global Rankings</h1>
        <p className="text-foreground/60 font-medium">Climb the ranks and earn exclusive badges.</p>
      </section>

      {/* Podium */}
      <section className="grid grid-cols-3 items-end gap-4 px-6 pt-10">
        {/* 2nd Place */}
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-full bg-zinc-200 border-4 border-white dark:border-zinc-900 shadow-xl overflow-hidden">
              <img src={users[1]?.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${users[1]?.id}`} alt="" />
            </div>
            <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-zinc-300 flex items-center justify-center text-xs font-black shadow-lg">2</div>
          </div>
          <div className="text-center">
            <p className="font-bold text-sm truncate w-24">{users[1]?.full_name || "???"}</p>
            <p className="text-xs font-black text-brand-600">{users[1]?.xp || 0} XP</p>
          </div>
          <div className="w-full h-24 bg-zinc-100 dark:bg-zinc-900 rounded-t-3xl border-x border-t border-border" />
        </div>

        {/* 1st Place */}
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-amber-100 border-4 border-amber-400 shadow-2xl shadow-amber-500/20 overflow-hidden scale-110">
               <img src={users[0]?.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${users[0]?.id}`} alt="" />
            </div>
            <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-amber-400 flex items-center justify-center text-sm font-black shadow-lg text-white">1</div>
            <Sparkles className="absolute -top-6 -left-6 w-8 h-8 text-amber-400 animate-pulse" />
          </div>
          <div className="text-center">
            <p className="font-black text-lg">{users[0]?.full_name || "???"}</p>
            <p className="text-sm font-black text-amber-600">{users[0]?.xp || 0} XP</p>
          </div>
          <div className="w-full h-36 bg-amber-50 dark:bg-amber-500/10 rounded-t-3xl border-x border-t border-amber-200" />
        </div>

        {/* 3rd Place */}
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-full bg-orange-100 border-4 border-white dark:border-zinc-900 shadow-xl overflow-hidden">
               <img src={users[2]?.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${users[2]?.id}`} alt="" />
            </div>
            <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-orange-300 flex items-center justify-center text-xs font-black shadow-lg">3</div>
          </div>
          <div className="text-center">
            <p className="font-bold text-sm truncate w-24">{users[2]?.full_name || "???"}</p>
            <p className="text-xs font-black text-brand-600">{users[2]?.xp || 0} XP</p>
          </div>
          <div className="w-full h-16 bg-zinc-50 dark:bg-zinc-900/50 rounded-t-3xl border-x border-t border-border" />
        </div>
      </section>

      {/* List */}
      <section className="bg-white dark:bg-zinc-950 rounded-[2.5rem] border border-border overflow-hidden shadow-sm">
        <div className="p-8 border-b border-border flex items-center justify-between">
          <h3 className="font-display font-bold text-lg">Ranking List</h3>
          <div className="flex items-center gap-2 text-xs font-bold text-foreground/40">
            <TrendingUp className="w-4 h-4" />
            Top 20 Participants
          </div>
        </div>

        <div className="divide-y divide-border">
          {users.map((u, i) => (
            <motion.div 
              key={u.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`p-6 flex items-center gap-6 transition-colors ${u.id === currentUser?.id ? "bg-brand-50/50 dark:bg-brand-500/5" : "hover:bg-zinc-50 dark:hover:bg-zinc-900"}`}
            >
              <div className="w-8 text-center font-black text-lg text-foreground/20">
                {i + 1}
              </div>
              <div className="w-12 h-12 rounded-full border border-border overflow-hidden">
                <img src={u.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${u.id}`} alt="" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-bold text-lg">{u.full_name}</p>
                  {u.id === currentUser?.id && (
                    <span className="px-2 py-0.5 rounded-full bg-brand-600 text-white text-[10px] font-black uppercase tracking-widest">You</span>
                  )}
                </div>
                <p className="text-xs font-bold text-foreground/40 uppercase tracking-widest">{u.level || "Beginner"}</p>
              </div>
              <div className="flex flex-col items-end">
                <p className="text-xl font-black text-brand-600">{u.xp} XP</p>
                <div className="flex items-center gap-1 text-orange-500 font-bold text-xs">
                  <Zap className="w-3 h-3 fill-orange-500" />
                  {u.streak}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* User Status Sticky Card */}
      {!users.find(u => u.id === currentUser?.id) && currentUser && (
        <div className="sticky bottom-6 bg-brand-600 rounded-[2.5rem] p-6 text-white shadow-2xl flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full border-2 border-white/20 overflow-hidden">
               <img src={currentUser.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${currentUser.id}`} alt="" />
            </div>
            <div>
              <p className="font-bold">Your Ranking</p>
              <p className="text-sm text-brand-100">Keep going to reach the Top 20!</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-black">{currentUser.xp} XP</p>
            <p className="text-xs font-black uppercase tracking-widest text-brand-200">#42nd Place</p>
          </div>
        </div>
      )}
    </div>
  );
}
