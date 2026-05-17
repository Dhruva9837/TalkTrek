-- Insert Initial Courses
INSERT INTO public.courses (title, description, language_code, level, image_url) VALUES
('Japanese Foundation', 'Master the basics of Japanese including Hiragana, Katakana, and basic greetings.', 'jp', 'Beginner', '🇯🇵'),
('Spanish Mastery', 'Learn essential Spanish for travel and daily conversations.', 'es', 'Beginner', '🇪🇸');

-- Insert Sample Lessons (Japanese)
INSERT INTO public.lessons (course_id, title, order_index, content) 
SELECT id, 'Greetings in Japanese', 1, '{
  "slides": [
    { "type": "vocabulary", "word": "こんにちは", "romaji": "Konnichiwa", "translation": "Hello" },
    { "type": "vocabulary", "word": "ありがとうございます", "romaji": "Arigatou gozaimasu", "translation": "Thank you (polite)" },
    { "type": "quiz", "question": "What does こんにちは mean?", "options": ["Hello", "Goodbye", "Thank you"], "correct": "Hello" }
  ]
}'::jsonb
FROM public.courses WHERE language_code = 'jp' LIMIT 1;

-- Insert Sample Vocabulary (for SRS)
INSERT INTO public.vocabulary (language_code, word, translation, romaji, example_sentence, level, category) VALUES
('jp', '猫', 'Cat', 'Neko', '猫が大好きです (I love cats).', 'Beginner', 'Animals'),
('jp', '犬', 'Dog', 'Inu', '犬は忠実です (Dogs are loyal).', 'Beginner', 'Animals'),
('es', 'Hola', 'Hello', null, 'Hola, ¿cómo estás?', 'Beginner', 'Greetings'),
('es', 'Gracias', 'Thank you', null, 'Muchas gracias por todo.', 'Beginner', 'Greetings');
