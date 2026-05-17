"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Lock, ArrowRight } from "lucide-react";
import { createClient } from "@/utils/supabase/client";

export default function Login() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });

    if (signInError) {
      setError(signInError.message);
      setIsLoading(false);
    } else {
      window.location.href = "/dashboard";
    }
  };

  const handleGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
  };

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 flex">
      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-between w-[420px] shrink-0 bg-zinc-950 p-12 text-white">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 bg-white rounded-md flex items-center justify-center">
            <span className="text-zinc-900 text-xs font-black">T</span>
          </div>
          <span className="font-bold text-base tracking-tight">TalkTrek</span>
        </Link>

        <div>
          <h1 className="text-4xl font-bold leading-tight mb-4">
            Welcome back.<br />Keep the streak going.
          </h1>
          <p className="text-zinc-400 text-sm leading-relaxed">
            Your personalized learning path and AI tutor are ready for today's session.
          </p>

          <div className="mt-8 bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col gap-3">
            {[
              { label: "Daily Streak", value: "🔥 21 days" },
              { label: "XP Today",     value: "⚡ 340 XP" },
              { label: "Global Rank",  value: "🏆 #1,204" },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between text-xs border-b border-zinc-800 pb-2 last:border-0 last:pb-0">
                <span className="text-zinc-400">{item.label}</span>
                <span className="font-medium">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs text-zinc-600">© 2026 TalkTrek Inc.</p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          {/* Mobile logo */}
          <Link href="/" className="flex items-center gap-2 mb-10 lg:hidden">
            <div className="w-7 h-7 bg-zinc-900 rounded-md flex items-center justify-center">
              <span className="text-white text-xs font-black">T</span>
            </div>
            <span className="font-bold text-zinc-900 dark:text-white text-base tracking-tight">TalkTrek</span>
          </Link>

          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-1">Log in</h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-8">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="text-zinc-900 dark:text-white font-medium hover:underline">
              Sign up free
            </Link>
          </p>

          {/* Google */}
          <button
            onClick={handleGoogle}
            type="button"
            className="w-full flex items-center justify-center gap-3 border border-zinc-200 dark:border-zinc-700 rounded-md py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-all mb-6"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c3.11 0 5.71-1.03 7.62-2.78l-3.57-2.77c-.98.66-2.23 1.06-4.05 1.06-3.11 0-5.75-2.1-6.7-4.91H2.1v2.86C4.01 20.21 7.74 23 12 23z" />
              <path fill="#FBBC05" d="M5.3 13.6c-.24-.71-.38-1.47-.38-2.26s.14-1.55.38-2.26V6.22H2.1a11.96 11.96 0 0 0 0 11.56l3.2-2.18z" />
              <path fill="#EA4335" d="M12 4.75c1.69 0 3.21.58 4.41 1.71l3.3-3.3C17.71 1.05 15.11 0 12 0 7.74 0 4.01 2.79 2.1 6.22l3.2 2.18c.95-2.81 3.59-4.91 6.7-4.91z" />
            </svg>
            Continue with Google
          </button>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-zinc-100 dark:bg-zinc-800" />
            <span className="text-xs text-zinc-400">or</span>
            <div className="flex-1 h-px bg-zinc-100 dark:bg-zinc-800" />
          </div>

          {/* Error */}
          {error && (
            <div className="mb-4 px-4 py-3 bg-red-50 dark:bg-red-950/40 border border-red-100 dark:border-red-900 rounded-md text-xs text-red-600 dark:text-red-400">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full pl-9 pr-4 py-2.5 text-sm bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-md outline-none focus:border-zinc-400 dark:focus:border-zinc-500 transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">Password</label>
                <Link href="#" className="text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-4 py-2.5 text-sm bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-md outline-none focus:border-zinc-400 dark:focus:border-zinc-500 transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 py-2.5 rounded-md text-sm font-medium hover:bg-zinc-700 dark:hover:bg-zinc-100 transition-all disabled:opacity-60 mt-1"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white/30 dark:border-zinc-900/30 border-t-white dark:border-t-zinc-900 rounded-full animate-spin" />
              ) : (
                <>
                  Log In
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
