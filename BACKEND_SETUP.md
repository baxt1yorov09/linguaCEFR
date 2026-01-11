# Backend Setup Guide

## To'liq Backend API - Professional Darajada Tayyor

### 1. O'rnatish

```bash
cd backend
pip install -r requirements.txt
```

### 2. Environment Variables

`backend/.env` fayl yarating:

```bash
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_DB=linguacefr
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres

JWT_SECRET_KEY=your_super_secret_jwt_key_here_change_this
```

### 3. Database

PostgreSQL ni ishga tushiring va database yarating:

```sql
CREATE DATABASE linguacefr;
```

### 4. Backendni Ishga Tushirish

```bash
cd backend
uvicorn app.main:app --reload
```

Backend `http://localhost:8000` da ishlaydi.

### 5. API Endpoints

#### Auth
- `POST /api/v1/auth/register` - Ro'yxatdan o'tish
- `POST /api/v1/auth/login` - Kirish

#### Users
- `GET /api/v1/users/me` - Current user ma'lumotlari
- `PATCH /api/v1/users/me` - User ma'lumotlarini yangilash
- `GET /api/v1/users/me/profile` - User profile + stats

#### Dashboard
- `GET /api/v1/dashboard/stats` - Dashboard statistika
- `GET /api/v1/dashboard/recent-activity` - So'nggi faoliyatlar

#### Movies
- `GET /api/v1/movies` - Movies ro'yxati
- `GET /api/v1/movies/{id}` - Movie detali + subtitrlari
- `POST /api/v1/movies/{id}/like` - Like qo'shish
- `POST /api/v1/movies/{id}/view` - View qo'shish

#### Vocabulary
- `GET /api/v1/vocabulary?cefr_level=A1` - Vocabulary ro'yxati
- `GET /api/v1/vocabulary/idioms?cefr_level=A1` - Idioms ro'yxati
- `GET /api/v1/vocabulary/my-progress` - User vocabulary progress
- `POST /api/v1/vocabulary/{id}/review` - Vocabulary review (spaced repetition)

#### Tests
- `GET /api/v1/tests` - Mock tests ro'yxati
- `GET /api/v1/tests/{id}` - Test detali + savollar
- `GET /api/v1/tests/results/my` - User test natijalari
- `POST /api/v1/tests/{id}/submit` - Test javoblarini yuborish

#### Practice
- `POST /api/v1/practice/sessions` - Yangi conversation session yaratish
- `GET /api/v1/practice/sessions` - User conversation sessions
- `GET /api/v1/practice/sessions/{id}` - Session detali
- `POST /api/v1/practice/sessions/{id}/message` - Sessionga message qo'shish
- `POST /api/v1/practice/sessions/{id}/end` - Sessionni tugatish

#### Friends
- `GET /api/v1/friends` - Friends ro'yxati
- `GET /api/v1/friends/requests` - Pending friend requests
- `POST /api/v1/friends/request` - Friend request yuborish
- `POST /api/v1/friends/requests/{id}/accept` - Request qabul qilish
- `POST /api/v1/friends/requests/{id}/reject` - Request rad etish

#### Leaderboard
- `GET /api/v1/leaderboard?limit=50` - Leaderboard ro'yxati

#### Teachers
- `GET /api/v1/teachers` - Teachers ro'yxati
- `GET /api/v1/teachers/{id}` - Teacher detali
- `POST /api/v1/teachers/{id}/book` - Lesson booking
- `GET /api/v1/teachers/my-bookings` - User bookings

#### Subscription
- `GET /api/v1/subscription/current` - Current subscription
- `POST /api/v1/subscription/create` - Yangi subscription yaratish
- `GET /api/v1/subscription/payments` - Payment history

### 6. Database Models

Barcha modellar yaratildi:
- User (subscription, progress maydonlari bilan)
- Movie, MovieSubtitle
- Vocabulary, Idiom, UserVocabulary
- MockTest, TestQuestion, TestResult
- ConversationSession
- Friendship
- Achievement, UserAchievement
- Teacher, LessonBooking
- Subscription, Payment

### 7. Features

✅ JWT Authentication
✅ User Management
✅ Subscription System
✅ Progress Tracking
✅ Spaced Repetition (Vocabulary)
✅ Test System
✅ AI Practice Sessions
✅ Friends System
✅ Leaderboard
✅ Teacher Booking
