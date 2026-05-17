"use client";

import Link from "next/link";
import {
  MessageCircle,
  Zap,
  BarChart2,
  Trophy,
  Mic,
  BookOpen,
  Users,
  Brain,
  ArrowRight,
  CheckCircle,
  Star,
} from "lucide-react";
import Navbar from "@/components/Navbar";

// ── Feature data ──────────────────────────────────────────────
const features = [
  {
    icon: MessageCircle,
    title: "AI Conversation Tutor",
    description:
      "Real-time AI chat with grammar correction, pronunciation feedback, and contextual sentence suggestions.",
  },
  {
    icon: Brain,
    title: "Adaptive Learning Path",
    description:
      "AI builds a personalized curriculum based on your skill level, mistakes, and retention score.",
  },
  {
    icon: Mic,
    title: "Speaking Practice Engine",
    description:
      "Voice conversations with speech recognition, accent analysis, and real-world scenario simulations.",
  },
  {
    icon: Zap,
    title: "Smart Spaced Repetition",
    description:
      "AI-powered revision queue that predicts weak areas and surfaces flashcards at the perfect moment.",
  },
  {
    icon: Trophy,
    title: "Gamification System",
    description:
      "Daily streaks, XP points, achievement badges, and a global leaderboard to keep you consistent.",
  },
  {
    icon: BookOpen,
    title: "Resource Library",
    description:
      "Grammar notes, vocabulary sheets, podcasts, JLPT prep material, and anime/movie learning mode.",
  },
  {
    icon: BarChart2,
    title: "Progress Analytics",
    description:
      "Track vocabulary learned, pronunciation score, speaking fluency, grammar mastery, and retention rate.",
  },
  {
    icon: Users,
    title: "Community & Social",
    description:
      "Language exchange, discussion rooms, group challenges, peer feedback, and community leaderboards.",
  },
];

// ── How it works ──────────────────────────────────────────────
const steps = [
  { step: "01", title: "Create Account", description: "Sign up with email or Google. Takes under a minute." },
  { step: "02", title: "Choose Your Language", description: "Pick your target language and set your daily goal." },
  { step: "03", title: "Take Skill Assessment", description: "A quick 5-minute test so AI can calibrate your level." },
  { step: "04", title: "Start Learning", description: "AI builds your roadmap. Begin lessons, practice speaking, earn XP." },
];

// ── Pricing ───────────────────────────────────────────────────
const plans = [
  {
    name: "Free",
    price: "₹0",
    period: "forever",
    description: "Great for trying out TalkTrek.",
    features: [
      "20 lessons / month",
      "Basic AI tutor (10 chats/day)",
      "Flashcards & quizzes",
      "Daily streak tracking",
      "Community access",
    ],
    cta: "Get Started",
    href: "/signup",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "₹399",
    period: "per month",
    description: "For serious learners who want to speak fluently.",
    features: [
      "Unlimited lessons",
      "Unlimited AI chat",
      "Full speaking simulations",
      "Accent & pronunciation scoring",
      "Advanced analytics dashboard",
      "Offline learning",
      "JLPT prep material",
      "Ad-free experience",
    ],
    cta: "Start 7-Day Trial",
    href: "/signup?plan=pro",
    highlighted: true,
  },
  {
    name: "Teams",
    price: "₹299",
    period: "per user / month",
    description: "Corporate & group learning solutions.",
    features: [
      "Everything in Pro",
      "Team analytics",
      "Admin dashboard",
      "Priority support",
      "Custom learning tracks",
    ],
    cta: "Contact Sales",
    href: "/contact",
    highlighted: false,
  },
];

// ── Testimonials ──────────────────────────────────────────────
const testimonials = [
  {
    name: "Priya S.",
    role: "JLPT N3 Passer",
    text: "TalkTrek's AI conversation practice helped me pass JLPT N3 in 6 months. The speaking simulations are incredibly realistic.",
  },
  {
    name: "Rahul M.",
    role: "Software Engineer",
    text: "I use it daily during my commute. The adaptive lessons and smart revision mean I never feel like I'm wasting time.",
  },
  {
    name: "Aisha K.",
    role: "Study Abroad Student",
    text: "The airport and hotel conversation scenarios literally saved me on my first trip to Japan. 10/10 recommend.",
  },
];

// ── Stat bar ──────────────────────────────────────────────────
const stats = [
  { value: "100K+", label: "Active Learners" },
  { value: "40%+", label: "30-Day Retention" },
  { value: "20 min", label: "Avg. Session" },
  { value: "70%+", label: "Speaking Completion" },
];

// ── Scenarios ─────────────────────────────────────────────────
const scenarios = [
  "Ordering food at a restaurant",
  "Airport & hotel communication",
  "Job interview preparation",
  "Casual anime-style dialogue",
  "Business meeting phrases",
  "Classroom interaction",
];

// ─────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white">
      <Navbar />

      <main>
        {/* ── HERO ─────────────────────────────────────────── */}
        <section className="pt-32 pb-24 px-6 text-center">
          <div className="max-w-3xl mx-auto flex flex-col items-center gap-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              AI-Powered Language Learning
            </span>

            <h1 className="text-5xl sm:text-6xl font-bold leading-tight tracking-tight text-zinc-900 dark:text-white">
              Speak the World.
            </h1>

            <p className="text-lg text-zinc-500 dark:text-zinc-400 max-w-xl leading-relaxed">
              TalkTrek helps you achieve real conversational fluency through AI conversations,
              adaptive lessons, and gamified daily practice — not boring memorization.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mt-2">
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-6 py-3 rounded-md text-sm font-medium hover:bg-zinc-700 dark:hover:bg-zinc-100 transition-all"
              >
                Start Learning Free
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="#how-it-works"
                className="inline-flex items-center justify-center border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 px-6 py-3 rounded-md text-sm font-medium hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-all"
              >
                See How It Works
              </Link>
            </div>

            <p className="text-xs text-zinc-400 dark:text-zinc-500">
              No credit card required · Cancel anytime
            </p>
          </div>
        </section>

        {/* ── STATS ────────────────────────────────────────── */}
        <section className="border-y border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 py-10 px-6">
          <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl font-bold text-zinc-900 dark:text-white">{s.value}</div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ── FEATURES ─────────────────────────────────────── */}
        <section id="features" className="py-24 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight mb-3">Everything you need to get fluent</h2>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm max-w-xl mx-auto">
                From AI conversations to smart revision, TalkTrek covers every aspect of language mastery.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-100 dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-800 rounded-xl overflow-hidden">
              {features.map((f) => {
                const Icon = f.icon;
                return (
                  <div
                    key={f.title}
                    className="bg-white dark:bg-zinc-950 p-6 flex flex-col gap-3 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-md bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-zinc-700 dark:text-zinc-300" />
                    </div>
                    <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">{f.title}</h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">{f.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── SPEAKING SCENARIOS ────────────────────────────── */}
        <section className="py-20 px-6 bg-zinc-50 dark:bg-zinc-900/40 border-y border-zinc-100 dark:border-zinc-800">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-medium text-zinc-400 uppercase tracking-widest">Speaking Practice</span>
              <h2 className="text-3xl font-bold tracking-tight mt-3 mb-4">
                Practice real-world conversations
              </h2>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed mb-6">
                Our AI speaking engine puts you in realistic scenarios with voice recognition, accent analysis, and confidence scoring — so you're ready for the real world.
              </p>
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 text-sm font-medium text-zinc-900 dark:text-white hover:underline"
              >
                Try a scenario <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {scenarios.map((scenario, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-lg px-4 py-3 text-sm text-zinc-700 dark:text-zinc-300"
                >
                  <Mic className="w-4 h-4 text-zinc-400 shrink-0" />
                  {scenario}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── HOW IT WORKS ─────────────────────────────────── */}
        <section id="how-it-works" className="py-24 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight mb-3">Get started in minutes</h2>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm">Four simple steps to fluency.</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {steps.map((s) => (
                <div key={s.step} className="flex flex-col gap-3">
                  <span className="text-xs font-mono text-zinc-300 dark:text-zinc-600">{s.step}</span>
                  <div className="w-px h-6 bg-zinc-100 dark:bg-zinc-800 ml-px" />
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">{s.title}</h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">{s.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── AI LEARNING PATH BENTO ───────────────────────── */}
        <section className="py-20 px-6 bg-zinc-50 dark:bg-zinc-900/40 border-y border-zinc-100 dark:border-zinc-800">
          <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
            {/* Big card */}
            <div className="md:col-span-2 bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 rounded-xl p-8 flex flex-col gap-4">
              <span className="text-xs font-medium text-zinc-400 uppercase tracking-widest">Adaptive AI</span>
              <h3 className="text-2xl font-bold tracking-tight">Your path, built by AI</h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                TalkTrek's AI engine dynamically creates a curriculum based on your skill level, learning speed, mistake history, and daily activity — adjusting in real-time as you improve.
              </p>
              <div className="mt-4 flex flex-col gap-2">
                {["Vocabulary → Grammar → Listening → Speaking → Mastery"].map((path) => (
                  <div key={path} className="text-xs font-mono bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-md px-3 py-2 text-zinc-500 dark:text-zinc-400">
                    {path}
                  </div>
                ))}
              </div>
            </div>

            {/* Gamification card */}
            <div className="bg-zinc-900 dark:bg-zinc-900 border border-zinc-800 rounded-xl p-8 flex flex-col gap-4 text-white">
              <span className="text-xs font-medium text-zinc-500 uppercase tracking-widest">Gamification</span>
              <h3 className="text-xl font-bold">Stay consistent</h3>
              <div className="flex flex-col gap-3 mt-2">
                {[
                  { label: "Daily Streak", value: "🔥 21 days" },
                  { label: "XP Today", value: "⚡ 340 XP" },
                  { label: "Global Rank", value: "🏆 #1,204" },
                  { label: "Badges", value: "🎖️ 8 earned" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between text-xs border-b border-zinc-800 pb-2 last:border-0">
                    <span className="text-zinc-400">{item.label}</span>
                    <span className="font-medium">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── PRICING ──────────────────────────────────────── */}
        <section id="pricing" className="py-24 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight mb-3">Simple, transparent pricing</h2>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm">
                Start free. Upgrade when you're ready.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {plans.map((plan) => (
                <div
                  key={plan.name}
                  className={`rounded-xl p-8 flex flex-col gap-6 border ${
                    plan.highlighted
                      ? "bg-zinc-900 dark:bg-zinc-900 border-zinc-700 text-white"
                      : "bg-white dark:bg-zinc-950 border-zinc-100 dark:border-zinc-800"
                  }`}
                >
                  <div>
                    <h3 className={`text-sm font-semibold mb-1 ${plan.highlighted ? "text-zinc-300" : "text-zinc-500"}`}>
                      {plan.name}
                    </h3>
                    <div className="flex items-end gap-1">
                      <span className={`text-3xl font-bold ${plan.highlighted ? "text-white" : "text-zinc-900 dark:text-white"}`}>
                        {plan.price}
                      </span>
                      <span className={`text-xs pb-1 ${plan.highlighted ? "text-zinc-400" : "text-zinc-400"}`}>
                        /{plan.period}
                      </span>
                    </div>
                    <p className={`text-xs mt-2 ${plan.highlighted ? "text-zinc-400" : "text-zinc-500 dark:text-zinc-400"}`}>
                      {plan.description}
                    </p>
                  </div>

                  <ul className="flex flex-col gap-2.5 flex-1">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <CheckCircle className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${plan.highlighted ? "text-emerald-400" : "text-emerald-500"}`} />
                        <span className={`text-xs ${plan.highlighted ? "text-zinc-300" : "text-zinc-600 dark:text-zinc-400"}`}>
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={plan.href}
                    className={`text-center text-sm font-medium py-2.5 rounded-md transition-all ${
                      plan.highlighted
                        ? "bg-white text-zinc-900 hover:bg-zinc-100"
                        : "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:bg-zinc-700 dark:hover:bg-zinc-100"
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── TESTIMONIALS ─────────────────────────────────── */}
        <section className="py-20 px-6 border-t border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight mb-3">Loved by learners</h2>
              <div className="flex items-center justify-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
                <span className="text-xs text-zinc-500 ml-2">4.9 / 5 from 3,000+ reviews</span>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <div
                  key={t.name}
                  className="bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 rounded-xl p-6 flex flex-col gap-4"
                >
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">"{t.text}"</p>
                  <div className="mt-auto">
                    <div className="text-sm font-semibold text-zinc-900 dark:text-white">{t.name}</div>
                    <div className="text-xs text-zinc-400">{t.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA BANNER ───────────────────────────────────── */}
        <section className="py-24 px-6">
          <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-6">
            <h2 className="text-4xl font-bold tracking-tight">
              Start speaking today.
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">
              Join 100,000+ learners who are building real fluency with TalkTrek. No credit card required.
            </p>
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-8 py-3.5 rounded-md text-sm font-medium hover:bg-zinc-700 dark:hover:bg-zinc-100 transition-all"
            >
              Get Started Free
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      {/* ── FOOTER ───────────────────────────────────────────── */}
      <footer className="border-t border-zinc-100 dark:border-zinc-800 py-12 px-6 bg-zinc-50 dark:bg-zinc-900/40">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 bg-zinc-900 dark:bg-white rounded flex items-center justify-center">
                <span className="text-white dark:text-zinc-900 text-xs font-black">T</span>
              </div>
              <span className="font-bold text-zinc-900 dark:text-white text-sm">TalkTrek</span>
            </div>
            <p className="text-xs text-zinc-400 max-w-xs">
              Elevating linguistic mastery through intelligent, structured immersion.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-xs">
            {[
              {
                heading: "Platform",
                links: ["Methodology", "AI Tutor", "Curriculum", "Pricing"],
              },
              {
                heading: "Institution",
                links: ["About Us", "Research", "Contact", "Blog"],
              },
              {
                heading: "Legal",
                links: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
              },
            ].map((col) => (
              <div key={col.heading} className="flex flex-col gap-2">
                <span className="font-medium text-zinc-900 dark:text-white">{col.heading}</span>
                {col.links.map((l) => (
                  <Link
                    key={l}
                    href="#"
                    className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors"
                  >
                    {l}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto mt-10 pt-6 border-t border-zinc-100 dark:border-zinc-800 text-xs text-zinc-400 flex flex-col sm:flex-row justify-between gap-2">
          <span>© 2026 TalkTrek Inc. All rights reserved.</span>
          <span>Made with ❤️ for language learners worldwide</span>
        </div>
      </footer>
    </div>
  );
}
