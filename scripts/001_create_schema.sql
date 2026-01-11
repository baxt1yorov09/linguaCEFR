-- CEFR Exam Preparation Platform Database Schema

-- Profiles table (extends auth.users)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  avatar_url TEXT,
  current_level TEXT DEFAULT 'A1' CHECK (current_level IN ('A1', 'A2', 'B1', 'B2', 'C1', 'C2')),
  target_level TEXT DEFAULT 'B2' CHECK (target_level IN ('A1', 'A2', 'B1', 'B2', 'C1', 'C2')),
  native_language TEXT DEFAULT 'Not specified',
  subscription_tier TEXT DEFAULT 'free' CHECK (subscription_tier IN ('free', 'basic', 'premium', 'enterprise')),
  subscription_expires_at TIMESTAMPTZ,
  xp_points INTEGER DEFAULT 0,
  streak_days INTEGER DEFAULT 0,
  last_activity_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Vocabulary table
CREATE TABLE IF NOT EXISTS vocabulary (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  word TEXT NOT NULL,
  definition TEXT NOT NULL,
  example_sentence TEXT,
  part_of_speech TEXT,
  pronunciation TEXT,
  audio_url TEXT,
  cefr_level TEXT NOT NULL CHECK (cefr_level IN ('A1', 'A2', 'B1', 'B2', 'C1', 'C2')),
  category TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Idioms and phrases table
CREATE TABLE IF NOT EXISTS idioms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  phrase TEXT NOT NULL,
  meaning TEXT NOT NULL,
  example_sentence TEXT,
  origin TEXT,
  cefr_level TEXT NOT NULL CHECK (cefr_level IN ('A1', 'A2', 'B1', 'B2', 'C1', 'C2')),
  category TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- User vocabulary progress
CREATE TABLE IF NOT EXISTS user_vocabulary (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  vocabulary_id UUID NOT NULL REFERENCES vocabulary(id) ON DELETE CASCADE,
  mastery_level INTEGER DEFAULT 0 CHECK (mastery_level >= 0 AND mastery_level <= 5),
  times_reviewed INTEGER DEFAULT 0,
  last_reviewed_at TIMESTAMPTZ,
  next_review_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, vocabulary_id)
);

-- Mock tests table
CREATE TABLE IF NOT EXISTS mock_tests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  cefr_level TEXT NOT NULL CHECK (cefr_level IN ('A1', 'A2', 'B1', 'B2', 'C1', 'C2')),
  test_type TEXT NOT NULL CHECK (test_type IN ('reading', 'writing', 'listening', 'speaking', 'full')),
  duration_minutes INTEGER NOT NULL,
  total_questions INTEGER NOT NULL,
  passing_score INTEGER NOT NULL,
  is_premium BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Test questions table
CREATE TABLE IF NOT EXISTS test_questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  test_id UUID NOT NULL REFERENCES mock_tests(id) ON DELETE CASCADE,
  question_type TEXT NOT NULL CHECK (question_type IN ('multiple_choice', 'fill_blank', 'essay', 'speaking', 'listening')),
  question_text TEXT NOT NULL,
  options JSONB,
  correct_answer TEXT,
  explanation TEXT,
  points INTEGER DEFAULT 1,
  order_index INTEGER NOT NULL,
  audio_url TEXT,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- User test results
CREATE TABLE IF NOT EXISTS test_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  test_id UUID NOT NULL REFERENCES mock_tests(id) ON DELETE CASCADE,
  score INTEGER NOT NULL,
  total_points INTEGER NOT NULL,
  percentage DECIMAL(5,2) NOT NULL,
  passed BOOLEAN NOT NULL,
  answers JSONB,
  ai_feedback TEXT,
  time_taken_minutes INTEGER,
  completed_at TIMESTAMPTZ DEFAULT NOW()
);

-- AI Conversation sessions
CREATE TABLE IF NOT EXISTS conversation_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  topic TEXT,
  cefr_level TEXT NOT NULL CHECK (cefr_level IN ('A1', 'A2', 'B1', 'B2', 'C1', 'C2')),
  messages JSONB DEFAULT '[]',
  corrections JSONB DEFAULT '[]',
  duration_seconds INTEGER,
  ai_score INTEGER,
  ai_feedback TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  ended_at TIMESTAMPTZ
);

-- Movie excerpts for learning
CREATE TABLE IF NOT EXISTS movie_excerpts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  movie_title TEXT NOT NULL,
  excerpt_title TEXT NOT NULL,
  video_url TEXT,
  transcript TEXT NOT NULL,
  cefr_level TEXT NOT NULL CHECK (cefr_level IN ('A1', 'A2', 'B1', 'B2', 'C1', 'C2')),
  duration_seconds INTEGER,
  vocabulary_highlights JSONB,
  idioms_used JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Shadowing exercises
CREATE TABLE IF NOT EXISTS shadowing_exercises (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  audio_url TEXT NOT NULL,
  transcript TEXT NOT NULL,
  cefr_level TEXT NOT NULL CHECK (cefr_level IN ('A1', 'A2', 'B1', 'B2', 'C1', 'C2')),
  duration_seconds INTEGER,
  category TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- User shadowing progress
CREATE TABLE IF NOT EXISTS user_shadowing_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  exercise_id UUID NOT NULL REFERENCES shadowing_exercises(id) ON DELETE CASCADE,
  attempts INTEGER DEFAULT 0,
  best_score INTEGER,
  last_attempt_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, exercise_id)
);

-- Teachers table
CREATE TABLE IF NOT EXISTS teachers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  bio TEXT,
  avatar_url TEXT,
  specializations TEXT[],
  languages TEXT[],
  cefr_levels_taught TEXT[],
  hourly_rate DECIMAL(10,2),
  currency TEXT DEFAULT 'USD',
  rating DECIMAL(3,2) DEFAULT 0,
  total_reviews INTEGER DEFAULT 0,
  total_lessons INTEGER DEFAULT 0,
  is_verified BOOLEAN DEFAULT FALSE,
  is_available BOOLEAN DEFAULT TRUE,
  timezone TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Teacher availability
CREATE TABLE IF NOT EXISTS teacher_availability (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  teacher_id UUID NOT NULL REFERENCES teachers(id) ON DELETE CASCADE,
  day_of_week INTEGER NOT NULL CHECK (day_of_week >= 0 AND day_of_week <= 6),
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Lesson bookings
CREATE TABLE IF NOT EXISTS lesson_bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  teacher_id UUID NOT NULL REFERENCES teachers(id) ON DELETE CASCADE,
  scheduled_at TIMESTAMPTZ NOT NULL,
  duration_minutes INTEGER NOT NULL DEFAULT 60,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
  meeting_url TEXT,
  notes TEXT,
  student_rating INTEGER CHECK (student_rating >= 1 AND student_rating <= 5),
  student_review TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- User achievements/badges
CREATE TABLE IF NOT EXISTS achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  icon TEXT,
  xp_reward INTEGER DEFAULT 0,
  requirement_type TEXT NOT NULL,
  requirement_value INTEGER NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- User earned achievements
CREATE TABLE IF NOT EXISTS user_achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  achievement_id UUID NOT NULL REFERENCES achievements(id) ON DELETE CASCADE,
  earned_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, achievement_id)
);

-- Enable Row Level Security on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_vocabulary ENABLE ROW LEVEL SECURITY;
ALTER TABLE test_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversation_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_shadowing_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE lesson_bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_achievements ENABLE ROW LEVEL SECURITY;

-- Public read access for content tables
ALTER TABLE vocabulary ENABLE ROW LEVEL SECURITY;
ALTER TABLE idioms ENABLE ROW LEVEL SECURITY;
ALTER TABLE mock_tests ENABLE ROW LEVEL SECURITY;
ALTER TABLE test_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE movie_excerpts ENABLE ROW LEVEL SECURITY;
ALTER TABLE shadowing_exercises ENABLE ROW LEVEL SECURITY;
ALTER TABLE teachers ENABLE ROW LEVEL SECURITY;
ALTER TABLE teacher_availability ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;

-- RLS Policies for profiles
CREATE POLICY "Users can view their own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update their own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert their own profile" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- RLS Policies for user_vocabulary
CREATE POLICY "Users can view their own vocabulary" ON user_vocabulary FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own vocabulary" ON user_vocabulary FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own vocabulary" ON user_vocabulary FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own vocabulary" ON user_vocabulary FOR DELETE USING (auth.uid() = user_id);

-- RLS Policies for test_results
CREATE POLICY "Users can view their own test results" ON test_results FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own test results" ON test_results FOR INSERT WITH CHECK (auth.uid() = user_id);

-- RLS Policies for conversation_sessions
CREATE POLICY "Users can view their own conversations" ON conversation_sessions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own conversations" ON conversation_sessions FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own conversations" ON conversation_sessions FOR UPDATE USING (auth.uid() = user_id);

-- RLS Policies for user_shadowing_progress
CREATE POLICY "Users can view their own shadowing progress" ON user_shadowing_progress FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own shadowing progress" ON user_shadowing_progress FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own shadowing progress" ON user_shadowing_progress FOR UPDATE USING (auth.uid() = user_id);

-- RLS Policies for lesson_bookings
CREATE POLICY "Users can view their own bookings" ON lesson_bookings FOR SELECT USING (auth.uid() = student_id);
CREATE POLICY "Users can insert their own bookings" ON lesson_bookings FOR INSERT WITH CHECK (auth.uid() = student_id);
CREATE POLICY "Users can update their own bookings" ON lesson_bookings FOR UPDATE USING (auth.uid() = student_id);

-- RLS Policies for user_achievements
CREATE POLICY "Users can view their own achievements" ON user_achievements FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own achievements" ON user_achievements FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Public read policies for content tables
CREATE POLICY "Anyone can view vocabulary" ON vocabulary FOR SELECT TO authenticated USING (true);
CREATE POLICY "Anyone can view idioms" ON idioms FOR SELECT TO authenticated USING (true);
CREATE POLICY "Anyone can view mock tests" ON mock_tests FOR SELECT TO authenticated USING (true);
CREATE POLICY "Anyone can view test questions" ON test_questions FOR SELECT TO authenticated USING (true);
CREATE POLICY "Anyone can view movie excerpts" ON movie_excerpts FOR SELECT TO authenticated USING (true);
CREATE POLICY "Anyone can view shadowing exercises" ON shadowing_exercises FOR SELECT TO authenticated USING (true);
CREATE POLICY "Anyone can view teachers" ON teachers FOR SELECT TO authenticated USING (true);
CREATE POLICY "Anyone can view teacher availability" ON teacher_availability FOR SELECT TO authenticated USING (true);
CREATE POLICY "Anyone can view achievements" ON achievements FOR SELECT TO authenticated USING (true);

-- Trigger to auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data ->> 'full_name', NULL)
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();
-- Seed vocabulary data for all CEFR levels
INSERT INTO vocabulary (word, definition, example_sentence, part_of_speech, cefr_level, category) VALUES
-- A1 Level
('hello', 'A greeting used when meeting someone', 'Hello, how are you?', 'interjection', 'A1', 'greetings'),
('goodbye', 'A farewell expression', 'Goodbye, see you tomorrow!', 'interjection', 'A1', 'greetings'),
('apple', 'A round fruit with red or green skin', 'I eat an apple every day.', 'noun', 'A1', 'food'),
('water', 'A clear liquid essential for life', 'Please give me a glass of water.', 'noun', 'A1', 'food'),
('house', 'A building where people live', 'My house has three bedrooms.', 'noun', 'A1', 'home'),
('book', 'Written or printed pages bound together', 'I am reading an interesting book.', 'noun', 'A1', 'education'),
('happy', 'Feeling pleasure or contentment', 'She looks very happy today.', 'adjective', 'A1', 'emotions'),
('big', 'Large in size', 'The elephant is a big animal.', 'adjective', 'A1', 'descriptions'),
('small', 'Little in size', 'The mouse is a small animal.', 'adjective', 'A1', 'descriptions'),
('walk', 'To move on foot', 'I walk to school every day.', 'verb', 'A1', 'actions'),

-- A2 Level
('appointment', 'An arranged meeting at a specific time', 'I have a doctor appointment at 3 PM.', 'noun', 'A2', 'daily_life'),
('comfortable', 'Providing physical ease and relaxation', 'This chair is very comfortable.', 'adjective', 'A2', 'descriptions'),
('delicious', 'Highly pleasant to taste', 'The pasta was absolutely delicious.', 'adjective', 'A2', 'food'),
('experience', 'Knowledge gained through involvement', 'She has five years of work experience.', 'noun', 'A2', 'work'),
('journey', 'An act of traveling from one place to another', 'The journey took three hours.', 'noun', 'A2', 'travel'),
('neighbor', 'A person living next door or nearby', 'Our neighbor has a beautiful garden.', 'noun', 'A2', 'community'),
('promise', 'An assurance that something will happen', 'I promise to help you tomorrow.', 'verb', 'A2', 'communication'),
('suggest', 'To put forward for consideration', 'Can you suggest a good restaurant?', 'verb', 'A2', 'communication'),
('temperature', 'The degree of heat or cold', 'The temperature today is 25 degrees.', 'noun', 'A2', 'weather'),
('unfortunately', 'Regrettably', 'Unfortunately, the store is closed.', 'adverb', 'A2', 'expressions'),

-- B1 Level
('accomplish', 'To achieve or complete successfully', 'She accomplished her goal of running a marathon.', 'verb', 'B1', 'achievement'),
('alternative', 'One of two or more available possibilities', 'We need to find an alternative solution.', 'noun', 'B1', 'decision_making'),
('circumstances', 'Conditions or facts that affect a situation', 'Under the circumstances, we had no choice.', 'noun', 'B1', 'situations'),
('demonstrate', 'To show clearly by giving proof or evidence', 'The experiment demonstrates the theory.', 'verb', 'B1', 'communication'),
('enthusiasm', 'Intense enjoyment and interest', 'Her enthusiasm for the project is inspiring.', 'noun', 'B1', 'emotions'),
('flexible', 'Able to change or be changed easily', 'We need a more flexible schedule.', 'adjective', 'B1', 'work'),
('guarantee', 'A promise that something will happen', 'The product comes with a two-year guarantee.', 'noun', 'B1', 'business'),
('implement', 'To put into effect', 'We will implement the new policy next month.', 'verb', 'B1', 'business'),
('negotiate', 'To discuss something to reach an agreement', 'They are negotiating a new contract.', 'verb', 'B1', 'business'),
('perspective', 'A particular way of viewing things', 'From my perspective, this is the best option.', 'noun', 'B1', 'opinion'),

-- B2 Level
('acknowledge', 'To accept or admit the existence of', 'He acknowledged his mistake publicly.', 'verb', 'B2', 'communication'),
('comprehensive', 'Including all elements; thorough', 'We need a comprehensive review of the system.', 'adjective', 'B2', 'descriptions'),
('contradictory', 'Containing opposing statements', 'The witnesses gave contradictory accounts.', 'adjective', 'B2', 'logic'),
('deteriorate', 'To become progressively worse', 'The situation continued to deteriorate.', 'verb', 'B2', 'change'),
('elaborate', 'Involving careful work and detail', 'She gave an elaborate explanation of the process.', 'adjective', 'B2', 'descriptions'),
('fluctuate', 'To rise and fall irregularly', 'Prices tend to fluctuate during the holiday season.', 'verb', 'B2', 'business'),
('hypothesis', 'A proposed explanation for a phenomenon', 'The scientist tested her hypothesis.', 'noun', 'B2', 'science'),
('inevitable', 'Certain to happen; unavoidable', 'Change is inevitable in any organization.', 'adjective', 'B2', 'certainty'),
('predominantly', 'Mainly; for the most part', 'The area is predominantly residential.', 'adverb', 'B2', 'descriptions'),
('substantial', 'Of considerable importance or size', 'They made substantial improvements to the product.', 'adjective', 'B2', 'descriptions'),

-- C1 Level
('ambiguous', 'Open to more than one interpretation', 'The contract language was ambiguous.', 'adjective', 'C1', 'language'),
('consensus', 'General agreement among a group', 'The committee reached a consensus on the proposal.', 'noun', 'C1', 'agreement'),
('deterioration', 'The process of becoming progressively worse', 'The deterioration of the building was evident.', 'noun', 'C1', 'change'),
('empirical', 'Based on observation or experience', 'The study provides empirical evidence for the theory.', 'adjective', 'C1', 'science'),
('facilitate', 'To make an action or process easier', 'Technology can facilitate communication.', 'verb', 'C1', 'assistance'),
('hierarchical', 'Arranged in order of rank', 'The company has a hierarchical structure.', 'adjective', 'C1', 'organization'),
('implications', 'The conclusions that can be drawn', 'The implications of this discovery are significant.', 'noun', 'C1', 'consequences'),
('meticulous', 'Showing great attention to detail', 'She is meticulous in her research.', 'adjective', 'C1', 'character'),
('paradigm', 'A typical example or pattern of something', 'This represents a paradigm shift in thinking.', 'noun', 'C1', 'concepts'),
('scrutinize', 'To examine closely and critically', 'The auditors will scrutinize every transaction.', 'verb', 'C1', 'analysis'),

-- C2 Level
('acquiesce', 'To accept something reluctantly without protest', 'She reluctantly acquiesced to their demands.', 'verb', 'C2', 'agreement'),
('concomitant', 'Naturally accompanying or associated', 'Stress is a concomitant of modern life.', 'adjective', 'C2', 'relationships'),
('dichotomy', 'A division into two contrasting things', 'There is a false dichotomy between work and life.', 'noun', 'C2', 'concepts'),
('ephemeral', 'Lasting for a very short time', 'Fame can be ephemeral in the digital age.', 'adjective', 'C2', 'time'),
('inexorable', 'Impossible to stop or prevent', 'The inexorable march of technology continues.', 'adjective', 'C2', 'certainty'),
('juxtaposition', 'Placing two things close together for contrast', 'The juxtaposition of old and new architecture is striking.', 'noun', 'C2', 'comparison'),
('obfuscate', 'To make something unclear or unintelligible', 'Technical jargon can obfuscate simple ideas.', 'verb', 'C2', 'communication'),
('paradigmatic', 'Serving as a typical example', 'This case is paradigmatic of the issues we face.', 'adjective', 'C2', 'examples'),
('quintessential', 'Representing the most perfect example', 'She is the quintessential professional.', 'adjective', 'C2', 'examples'),
('ubiquitous', 'Present everywhere', 'Smartphones have become ubiquitous in modern society.', 'adjective', 'C2', 'presence');

-- Seed idioms data
INSERT INTO idioms (phrase, meaning, example_sentence, cefr_level, category) VALUES
-- A2 Level
('break the ice', 'To start a conversation in a social situation', 'He told a joke to break the ice at the party.', 'A2', 'social'),
('piece of cake', 'Something very easy to do', 'The exam was a piece of cake!', 'A2', 'difficulty'),
('cost an arm and a leg', 'Very expensive', 'That car costs an arm and a leg.', 'A2', 'money'),
('hit the road', 'To leave or start a journey', 'We need to hit the road early tomorrow.', 'A2', 'travel'),
('under the weather', 'Feeling ill', 'I am feeling a bit under the weather today.', 'A2', 'health'),

-- B1 Level
('beat around the bush', 'To avoid talking about what is important', 'Stop beating around the bush and tell me the truth.', 'B1', 'communication'),
('bite off more than you can chew', 'To take on more than one can handle', 'I think I bit off more than I could chew with this project.', 'B1', 'work'),
('get out of hand', 'To become uncontrollable', 'The situation got out of hand quickly.', 'B1', 'control'),
('in the same boat', 'In the same difficult situation', 'We are all in the same boat during this crisis.', 'B1', 'situations'),
('kill two birds with one stone', 'To achieve two things with one action', 'By cycling to work, I kill two birds with one stone.', 'B1', 'efficiency'),
('let the cat out of the bag', 'To reveal a secret', 'Who let the cat out of the bag about the surprise party?', 'B1', 'secrets'),
('on the same page', 'In agreement or understanding', 'Let us make sure we are on the same page before proceeding.', 'B1', 'agreement'),
('pull someone''s leg', 'To joke with someone', 'I was just pulling your leg, don''t take it seriously.', 'B1', 'humor'),
('the ball is in your court', 'It is your turn to take action', 'I have made my offer, now the ball is in your court.', 'B1', 'decision'),
('wrap your head around', 'To understand something complex', 'I am still trying to wrap my head around this concept.', 'B1', 'understanding'),

-- B2 Level
('a blessing in disguise', 'Something good that initially seems bad', 'Losing that job was a blessing in disguise.', 'B2', 'perspective'),
('add fuel to the fire', 'To make a bad situation worse', 'His comments only added fuel to the fire.', 'B2', 'conflict'),
('barking up the wrong tree', 'To pursue a wrong course of action', 'If you think I did it, you are barking up the wrong tree.', 'B2', 'mistakes'),
('burn the midnight oil', 'To work late into the night', 'I have been burning the midnight oil to finish this report.', 'B2', 'work'),
('cut corners', 'To do something in the easiest way', 'We cannot afford to cut corners on safety.', 'B2', 'quality'),
('get your act together', 'To organize yourself and your activities', 'You need to get your act together before the deadline.', 'B2', 'organization'),
('hit the nail on the head', 'To be exactly right', 'You hit the nail on the head with that analysis.', 'B2', 'accuracy'),
('jump on the bandwagon', 'To join others in something popular', 'Many companies are jumping on the sustainability bandwagon.', 'B2', 'trends'),
('leave no stone unturned', 'To try every possible means', 'We will leave no stone unturned in our search for the truth.', 'B2', 'thoroughness'),
('think outside the box', 'To think creatively', 'We need to think outside the box to solve this problem.', 'B2', 'creativity'),

-- C1 Level
('a drop in the ocean', 'A very small amount compared to what is needed', 'Our donation is just a drop in the ocean.', 'C1', 'proportion'),
('come to grips with', 'To begin to understand or deal with', 'She is still coming to grips with the new system.', 'C1', 'understanding'),
('go against the grain', 'To differ from the norm', 'His unconventional approach goes against the grain.', 'C1', 'nonconformity'),
('have a vested interest', 'To have a personal stake in something', 'They have a vested interest in the project''s success.', 'C1', 'involvement'),
('in the pipeline', 'Being planned or developed', 'Several new features are in the pipeline.', 'C1', 'planning'),
('move the goalposts', 'To change rules or conditions unfairly', 'They keep moving the goalposts on us.', 'C1', 'fairness'),
('push the envelope', 'To go beyond accepted limits', 'This design really pushes the envelope.', 'C1', 'innovation'),
('read between the lines', 'To understand hidden meaning', 'You need to read between the lines of her statement.', 'C1', 'interpretation'),
('the devil is in the details', 'Small things can cause problems', 'The plan looks good, but the devil is in the details.', 'C1', 'caution'),
('tip of the iceberg', 'A small part of a larger problem', 'This scandal is just the tip of the iceberg.', 'C1', 'scope'),

-- C2 Level
('carte blanche', 'Complete freedom to act as one wishes', 'The CEO gave her carte blanche to restructure the department.', 'C2', 'authority'),
('fait accompli', 'Something already done that cannot be changed', 'The merger was presented as a fait accompli.', 'C2', 'situations'),
('modus operandi', 'A way of doing things', 'Deception is his usual modus operandi.', 'C2', 'methods'),
('non sequitur', 'A statement that does not logically follow', 'His argument contained several non sequiturs.', 'C2', 'logic'),
('quid pro quo', 'Something given in exchange for something', 'The deal was a simple quid pro quo.', 'C2', 'exchange'),
('sine qua non', 'An essential condition', 'Trust is the sine qua non of any relationship.', 'C2', 'essentials'),
('status quo', 'The existing state of affairs', 'They want to maintain the status quo.', 'C2', 'situations'),
('ad hoc', 'For a specific purpose', 'We formed an ad hoc committee to address the issue.', 'C2', 'organization'),
('de facto', 'In fact, whether by right or not', 'English is the de facto language of business.', 'C2', 'reality'),
('per se', 'By or in itself', 'Money per se is not the problem.', 'C2', 'clarification');

-- Seed mock tests
INSERT INTO mock_tests (title, description, cefr_level, test_type, duration_minutes, total_questions, passing_score, is_premium) VALUES
('A1 Reading Basics', 'Test your ability to understand simple texts', 'A1', 'reading', 20, 10, 60, false),
('A1 Listening Introduction', 'Practice understanding basic spoken English', 'A1', 'listening', 15, 10, 60, false),
('A2 Reading Comprehension', 'Understand everyday texts and messages', 'A2', 'reading', 30, 15, 65, false),
('A2 Writing Practice', 'Write simple messages and descriptions', 'A2', 'writing', 30, 5, 65, false),
('B1 Reading Assessment', 'Comprehend factual texts on familiar topics', 'B1', 'reading', 45, 20, 70, false),
('B1 Full Practice Test', 'Complete CEFR B1 simulation exam', 'B1', 'full', 120, 50, 70, true),
('B2 Advanced Reading', 'Analyze complex texts and arguments', 'B2', 'reading', 60, 25, 75, false),
('B2 Speaking Assessment', 'Express opinions and debate fluently', 'B2', 'speaking', 20, 10, 75, true),
('B2 Full Exam Simulation', 'Complete CEFR B2 simulation exam', 'B2', 'full', 180, 60, 75, true),
('C1 Academic Reading', 'Understand demanding academic texts', 'C1', 'reading', 75, 30, 80, true),
('C1 Professional Writing', 'Write clear, well-structured expositions', 'C1', 'writing', 60, 3, 80, true),
('C1 Full Proficiency Test', 'Complete CEFR C1 simulation exam', 'C1', 'full', 240, 70, 80, true),
('C2 Mastery Reading', 'Comprehend virtually everything read', 'C2', 'reading', 90, 35, 85, true),
('C2 Full Mastery Exam', 'Complete CEFR C2 simulation exam', 'C2', 'full', 300, 80, 85, true);

-- Seed achievements
INSERT INTO achievements (name, description, icon, xp_reward, requirement_type, requirement_value) VALUES
('First Steps', 'Complete your first lesson', 'footprints', 50, 'lessons_completed', 1),
('Vocabulary Builder', 'Learn 50 new words', 'book-open', 100, 'words_learned', 50),
('Word Master', 'Learn 500 new words', 'graduation-cap', 500, 'words_learned', 500),
('Conversation Starter', 'Complete 5 AI conversations', 'message-circle', 150, 'conversations', 5),
('Fluent Speaker', 'Complete 50 AI conversations', 'messages-square', 750, 'conversations', 50),
('Test Taker', 'Complete your first mock test', 'file-check', 100, 'tests_completed', 1),
('Exam Ready', 'Pass 10 mock tests', 'award', 500, 'tests_passed', 10),
('Week Warrior', 'Maintain a 7-day streak', 'flame', 200, 'streak_days', 7),
('Month Master', 'Maintain a 30-day streak', 'crown', 1000, 'streak_days', 30),
('Level Up', 'Advance to the next CEFR level', 'trending-up', 1000, 'level_advancement', 1),
('Shadow Master', 'Complete 25 shadowing exercises', 'mic', 300, 'shadowing_completed', 25),
('Movie Buff', 'Watch 10 movie excerpts', 'film', 200, 'movies_watched', 10),
('Social Learner', 'Book your first live lesson', 'users', 150, 'live_lessons', 1);

-- Seed some sample teachers
INSERT INTO teachers (full_name, email, bio, specializations, languages, cefr_levels_taught, hourly_rate, rating, is_verified) VALUES
('Sarah Johnson', 'sarah.j@example.com', 'Certified CEFR examiner with 10 years of experience teaching English to speakers of various languages.', ARRAY['Business English', 'CEFR Preparation', 'Academic Writing'], ARRAY['English', 'Spanish', 'French'], ARRAY['B1', 'B2', 'C1', 'C2'], 45.00, 4.9, true),
('Michael Chen', 'michael.c@example.com', 'Native speaker specialized in pronunciation and conversational English. DELTA certified.', ARRAY['Pronunciation', 'Conversation', 'Listening Skills'], ARRAY['English', 'Mandarin'], ARRAY['A1', 'A2', 'B1', 'B2'], 35.00, 4.7, true),
('Emma Williams', 'emma.w@example.com', 'Cambridge certified examiner. Expert in preparing students for official CEFR exams.', ARRAY['Exam Preparation', 'Grammar', 'Reading Comprehension'], ARRAY['English', 'German'], ARRAY['B2', 'C1', 'C2'], 55.00, 4.95, true),
('James Rodriguez', 'james.r@example.com', 'Specializing in beginner English with a focus on building confidence and basic communication skills.', ARRAY['Beginner English', 'Vocabulary Building', 'Basic Grammar'], ARRAY['English', 'Spanish', 'Portuguese'], ARRAY['A1', 'A2', 'B1'], 30.00, 4.6, true),
('Lisa Anderson', 'lisa.a@example.com', 'Business English specialist helping professionals achieve their career goals through better communication.', ARRAY['Business English', 'Presentation Skills', 'Email Writing'], ARRAY['English'], ARRAY['B1', 'B2', 'C1'], 50.00, 4.85, true);

-- Friends/Connections System
CREATE TABLE IF NOT EXISTS friendships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  friend_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'blocked')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  accepted_at TIMESTAMPTZ,
  UNIQUE(user_id, friend_id)
);

-- User settings table
CREATE TABLE IF NOT EXISTS user_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE,
  theme TEXT DEFAULT 'system' CHECK (theme IN ('light', 'dark', 'system')),
  reduced_motion BOOLEAN DEFAULT FALSE,
  notification_email BOOLEAN DEFAULT TRUE,
  notification_push BOOLEAN DEFAULT TRUE,
  profile_visibility TEXT DEFAULT 'friends' CHECK (profile_visibility IN ('public', 'friends', 'private')),
  show_on_leaderboard BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE friendships ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_settings ENABLE ROW LEVEL SECURITY;

-- RLS Policies for friendships
CREATE POLICY "Users can view their friendships" ON friendships 
  FOR SELECT USING (auth.uid() = user_id OR auth.uid() = friend_id);
CREATE POLICY "Users can create friend requests" ON friendships 
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their friendships" ON friendships 
  FOR UPDATE USING (auth.uid() = user_id OR auth.uid() = friend_id);
CREATE POLICY "Users can delete their friendships" ON friendships 
  FOR DELETE USING (auth.uid() = user_id OR auth.uid() = friend_id);

-- RLS Policies for user_settings
CREATE POLICY "Users can view their own settings" ON user_settings 
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own settings" ON user_settings 
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own settings" ON user_settings 
  FOR UPDATE USING (auth.uid() = user_id);

-- Update profiles RLS to allow viewing friends' profiles
DROP POLICY IF EXISTS "Users can view their own profile" ON profiles;
CREATE POLICY "Users can view profiles" ON profiles 
  FOR SELECT USING (
    auth.uid() = id 
    OR EXISTS (
      SELECT 1 FROM user_settings us 
      WHERE us.user_id = profiles.id 
      AND us.profile_visibility = 'public'
    )
    OR EXISTS (
      SELECT 1 FROM friendships f 
      WHERE f.status = 'accepted' 
      AND ((f.user_id = auth.uid() AND f.friend_id = profiles.id) 
           OR (f.friend_id = auth.uid() AND f.user_id = profiles.id))
    )
  );

-- Trigger to auto-create user settings on signup
CREATE OR REPLACE FUNCTION public.handle_new_user_settings()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.user_settings (user_id)
  VALUES (NEW.id)
  ON CONFLICT (user_id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created_settings ON auth.users;
CREATE TRIGGER on_auth_user_created_settings
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user_settings();
