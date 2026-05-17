require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');
const OpenAI = require('openai');

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: process.env.FRONTEND_URL }));
app.use(express.json());

// Initialize Supabase
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Routes
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'LinguaFlow Backend is running' });
});

// AI Roleplay Endpoint
app.post('/api/ai/chat', async (req, res) => {
  try {
    const { messages, scenario } = req.body;

    const response = await openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      messages: [
        { 
          role: "system", 
          content: `You are an expert language tutor for the scenario: ${scenario}. 
          Help the user practice their speaking skills. 
          If they make a mistake, gently correct them in a "Correction: ..." block. 
          Keep the conversation engaging and appropriate for the scenario.` 
        },
        ...messages
      ],
    });

    res.json(response.choices[0].message);
  } catch (error) {
    console.error('AI Chat Error:', error);
    res.status(500).json({ error: 'Failed to process AI chat' });
  }
});

// AI TTS Endpoint
app.post('/api/ai/tts', async (req, res) => {
  try {
    const { text, voice = 'alloy' } = req.body;

    const mp3 = await openai.audio.speech.create({
      model: "tts-1",
      voice: voice,
      input: text,
    });

    const buffer = Buffer.from(await mp3.arrayBuffer());
    res.set({
      'Content-Type': 'audio/mpeg',
      'Content-Length': buffer.length,
    });
    res.send(buffer);
  } catch (error) {
    console.error('AI TTS Error:', error);
    res.status(500).json({ error: 'Failed to generate speech' });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
