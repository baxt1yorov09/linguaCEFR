export type CEFRLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2"

export type SubscriptionTier = "free" | "basic" | "premium" | "enterprise"

export interface User {
  id: number
  email: string
  full_name: string | null
  cefr_level: CEFRLevel | null
  avatar_url: string | null
  target_level: CEFRLevel | null
  native_language: string | null
  subscription_tier: SubscriptionTier
  subscription_expires_at: string | null
  xp_points: number
  streak_days: number
  last_activity_at: string | null
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Profile {
  id: string
  full_name: string | null
  avatar_url: string | null
  current_level: CEFRLevel
  target_level: CEFRLevel
  native_language: string
  subscription_tier: SubscriptionTier
  subscription_expires_at: string | null
  xp_points: number
  streak_days: number
  last_activity_at: string
  created_at: string
  updated_at: string
}

export interface Vocabulary {
  id: string
  word: string
  definition: string
  example_sentence: string | null
  part_of_speech: string | null
  pronunciation: string | null
  audio_url: string | null
  cefr_level: CEFRLevel
  category: string | null
  created_at: string
}

export interface Idiom {
  id: string
  phrase: string
  meaning: string
  example_sentence: string | null
  origin: string | null
  cefr_level: CEFRLevel
  category: string | null
  created_at: string
}

export interface MockTest {
  id: string
  title: string
  description: string | null
  cefr_level: CEFRLevel
  test_type: "reading" | "writing" | "listening" | "speaking" | "full"
  duration_minutes: number
  total_questions: number
  passing_score: number
  is_premium: boolean
  created_at: string
}

export interface TestQuestion {
  id: string
  test_id: string
  question_type: "multiple_choice" | "fill_blank" | "essay" | "speaking" | "listening"
  question_text: string
  options: string[] | null
  correct_answer: string | null
  explanation: string | null
  points: number
  order_index: number
  audio_url: string | null
  image_url: string | null
}

export interface TestResult {
  id: string
  user_id: string
  test_id: string
  score: number
  total_points: number
  percentage: number
  passed: boolean
  answers: Record<string, string>
  ai_feedback: string | null
  time_taken_minutes: number | null
  completed_at: string
}

export interface Teacher {
  id: string
  user_id: string | null
  full_name: string
  email: string
  bio: string | null
  avatar_url: string | null
  specializations: string[]
  languages: string[]
  cefr_levels_taught: CEFRLevel[]
  hourly_rate: number
  currency: string
  rating: number
  total_reviews: number
  total_lessons: number
  is_verified: boolean
  is_available: boolean
  timezone: string | null
  created_at: string
}

export interface LessonBooking {
  id: string
  student_id: string
  teacher_id: string
  scheduled_at: string
  duration_minutes: number
  status: "pending" | "confirmed" | "completed" | "cancelled"
  meeting_url: string | null
  notes: string | null
  student_rating: number | null
  student_review: string | null
  created_at: string
}

export interface ConversationSession {
  id: string
  user_id: string
  topic: string | null
  cefr_level: CEFRLevel
  messages: ConversationMessage[]
  corrections: Correction[]
  duration_seconds: number | null
  ai_score: number | null
  ai_feedback: string | null
  created_at: string
  ended_at: string | null
}

export interface ConversationMessage {
  role: "user" | "assistant"
  content: string
  timestamp: string
}

export interface Correction {
  original: string
  corrected: string
  explanation: string
}

export interface Achievement {
  id: string
  name: string
  description: string
  icon: string | null
  xp_reward: number
  requirement_type: string
  requirement_value: number
}

export interface MovieExcerpt {
  id: string
  movie_title: string
  excerpt_title: string
  video_url: string | null
  transcript: string
  cefr_level: CEFRLevel
  duration_seconds: number | null
  vocabulary_highlights: string[] | null
  idioms_used: string[] | null
  created_at: string
}

export interface ShadowingExercise {
  id: string
  title: string
  audio_url: string
  transcript: string
  cefr_level: CEFRLevel
  duration_seconds: number | null
  category: string | null
  created_at: string
}

export interface Friendship {
  id: string
  user_id: string
  friend_id: string
  status: "pending" | "accepted" | "blocked"
  created_at: string
  accepted_at: string | null
}

export interface UserSettings {
  id: string
  user_id: string
  theme: "light" | "dark" | "system"
  reduced_motion: boolean
  notification_email: boolean
  notification_push: boolean
  profile_visibility: "public" | "friends" | "private"
  show_on_leaderboard: boolean
  created_at: string
  updated_at: string
}

export interface FriendWithProfile {
  id: string
  profile: Profile
  status: "pending" | "accepted" | "blocked"
  is_requester: boolean
}

export interface LeaderboardEntry {
  rank: number
  user_id: string
  full_name: string
  avatar_url: string | null
  current_level: CEFRLevel
  xp_points: number
  streak_days: number
  achievements_count: number
  is_friend: boolean
  is_current_user: boolean
}
