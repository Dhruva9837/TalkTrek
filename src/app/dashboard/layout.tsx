"use client";

import Sidebar from "@/components/Sidebar";
import { Search, Bell, Flame, Trophy } from "lucide-react";
import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [profile, setProfile] = useState<any>(null);
  const supabase = createClient();

  useEffect(() => {
    async function fetchProfile() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", user.id)
          .single();
        if (data) setProfile(data);
      }
    }
    fetchProfile();
  }, []);

  return (
    <div className="flex min-h-screen bg-white dark:bg-zinc-950">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        {/* Top Header */}
        <header className="h-16 bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 px-6 flex items-center justify-between sticky top-0 z-40">
          <div className="flex-1 max-w-sm">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 group-focus-within:text-zinc-900 dark:group-focus-within:text-white transition-colors" />
              <input 
                type="text" 
                placeholder="Search..."
                className="w-full pl-9 pr-4 py-1.5 bg-zinc-50 dark:bg-zinc-900 border border-transparent focus:border-zinc-200 dark:focus:border-zinc-700 rounded-md outline-none transition-all text-sm font-medium"
              />
            </div>
          </div>

          <div className="flex items-center gap-5">
            <div className="flex items-center gap-3 border-r border-zinc-200 dark:border-zinc-800 pr-5">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                <Flame className="w-3.5 h-3.5 text-orange-500 fill-current" />
                {profile?.streak || 0} Days
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                <Trophy className="w-3.5 h-3.5 text-zinc-400 fill-current" />
                {profile?.xp?.toLocaleString() || 0} XP
              </div>
            </div>
            
            <button className="relative p-1.5 rounded-md hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors">
              <Bell className="w-4.5 h-4.5 text-zinc-500 hover:text-zinc-900 dark:hover:text-white" />
              <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-rose-500 rounded-full" />
            </button>
            
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium leading-none text-zinc-900 dark:text-white">{profile?.full_name || "User"}</p>
                <p className="text-xs text-zinc-400 font-medium capitalize mt-0.5">{profile?.level || "Beginner"}</p>
              </div>
              <div className="w-8 h-8 rounded-md border border-zinc-200 dark:border-zinc-700 flex items-center justify-center bg-zinc-50 dark:bg-zinc-900 text-sm font-medium text-zinc-600 dark:text-zinc-300 overflow-hidden">
                {profile?.avatar_url ? (
                  <img src={profile.avatar_url} alt="" className="w-full h-full object-cover" />
                ) : (
                  profile?.full_name?.substring(0, 1).toUpperCase() || "U"
                )}
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}
