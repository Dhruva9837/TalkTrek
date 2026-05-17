"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Home, 
  BookOpen, 
  MessageSquare, 
  Library, 
  Trophy, 
  Settings,
  LogOut,
  ChevronRight
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const menuItems = [
  { icon: <Home className="w-5 h-5" />, label: "Dashboard", href: "/dashboard" },
  { icon: <BookOpen className="w-5 h-5" />, label: "Courses", href: "/courses" },
  { icon: <MessageSquare className="w-5 h-5" />, label: "AI Practice", href: "/ai-practice" },
  { icon: <Library className="w-5 h-5" />, label: "Library", href: "/library" },
  { icon: <Trophy className="w-5 h-5" />, label: "Leaderboard", href: "/leaderboard" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r border-zinc-200 dark:border-zinc-800 h-screen flex flex-col bg-white dark:bg-zinc-950 sticky top-0">
      <div className="p-6">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-7 h-7 bg-zinc-900 dark:bg-white rounded-md flex items-center justify-center group-hover:scale-105 transition-transform">
            <span className="text-white dark:text-zinc-900 text-xs font-black">T</span>
          </div>
          <span className="text-base font-bold text-zinc-900 dark:text-white tracking-tight">TalkTrek</span>
        </Link>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center justify-between p-2.5 rounded-md transition-colors group text-sm",
                isActive 
                  ? "bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white" 
                  : "text-zinc-500 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-50 dark:hover:bg-zinc-900"
              )}
            >
              <div className="flex items-center gap-3">
                <div className={cn(
                  "w-8 h-8 rounded-md flex items-center justify-center transition-colors",
                  isActive 
                    ? "bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white" 
                    : "bg-transparent text-zinc-400 group-hover:text-zinc-600 dark:group-hover:text-zinc-300"
                )}>
                  {item.icon}
                </div>
                <span className="font-medium">{item.label}</span>
              </div>
              {isActive && <ChevronRight className="w-4 h-4 text-zinc-400" />}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-zinc-200 dark:border-zinc-800">
        <div className="border border-zinc-200 dark:border-zinc-800 rounded-md p-4 mb-4 relative overflow-hidden bg-zinc-50 dark:bg-zinc-900/50">
          <div className="relative z-10">
            <p className="text-xs font-medium text-zinc-400 uppercase tracking-wider mb-1">Premium</p>
            <p className="text-sm font-bold text-zinc-900 dark:text-white mb-3">Unlimited AI Chat</p>
            <button className="w-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-xs font-medium py-2 rounded-md hover:bg-zinc-700 dark:hover:bg-zinc-100 transition-colors">
              Upgrade Now
            </button>
          </div>
        </div>

        <div className="space-y-0.5">
          <Link href="/settings" className="flex items-center gap-3 p-2.5 text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-50 dark:hover:bg-zinc-900 rounded-md transition-colors font-medium">
            <Settings className="w-4 h-4" />
            Settings
          </Link>
          <button className="w-full flex items-center gap-3 p-2.5 text-sm text-zinc-500 hover:text-rose-600 hover:bg-zinc-50 dark:hover:bg-zinc-900 rounded-md transition-colors font-medium">
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </div>
    </aside>
  );
}
