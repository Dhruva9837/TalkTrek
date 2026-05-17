# 🌊 LinguaFlow - AI Language Learning Platform

LinguaFlow is a modern, interactive language learning ecosystem built with Next.js, Supabase, and GPT-4.

## 🚀 Features
- **AI Practice Partner**: Real-time roleplay conversations with grammar corrections.
- **SRS Flashcards**: Spaced Repetition System for vocabulary mastery.
- **Gamified Learning**: XP, Streaks, and Level-up system.
- **Resource Library**: Filterable study guides and multimedia.
- **Premium UI**: Mesh gradients, floating animations, and glassmorphism.

## 🛠️ Tech Stack
- **Frontend**: Next.js 15 (App Router), Tailwind CSS v4, Framer Motion.
- **Backend**: Node.js, Express, OpenAI API.
- **Database**: Supabase (PostgreSQL, Auth, Storage).

## ⚙️ Setup Instructions

### 1. Database Setup (Supabase)
Run the following SQL scripts in your Supabase SQL Editor in this order:
1. `supabase_schema.sql` (Core tables)
2. `supabase_srs_update.sql` (Vocabulary & SRS)
3. `supabase_resources_setup.sql` (Library)
4. `seed_data.sql` (Starter content)

### 2. Environment Variables
#### Frontend (`.env.local`)
```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_key
```

#### Backend (`backend/.env`)
```env
PORT=5000
SUPABASE_URL=your_project_url
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
OPENAI_API_KEY=your_openai_key
FRONTEND_URL=http://localhost:3000
```

### 3. Run the Project
#### Start Frontend:
```bash
npm run dev
```

#### Start Backend:
```bash
cd backend
npm install
node index.js
```

## 🎯 MVP Status
The project currently meets all MVP requirements defined in the PRD, including Auth, 2 language tracks (Japanese/Spanish), Lesson Engine, AI Chat, and Progress Tracking.
