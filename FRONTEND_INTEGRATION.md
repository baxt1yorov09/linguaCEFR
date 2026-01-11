# Frontend Integration Guide

## Barcha Sahifalar Backendga Ulangan

### 1. API Client

`lib/api.ts` - Barcha backend API endpointlari uchun client yaratildi:

- `authApi` - Authentication
- `usersApi` - User management
- `dashboardApi` - Dashboard stats
- `moviesApi` - Movies
- `vocabularyApi` - Vocabulary & Idioms
- `testsApi` - Mock Tests
- `practiceApi` - AI Practice
- `friendsApi` - Friends
- `leaderboardApi` - Leaderboard
- `teachersApi` - Teachers
- `subscriptionApi` - Subscription & Payments

### 2. Ulangan Sahifalar

✅ **Dashboard** (`app/dashboard/page.tsx`)
- Backenddan stats olish
- Recent activity
- User profile

✅ **Movies** (`app/dashboard/movies/page.tsx`)
- Movies ro'yxati
- Movie detali + subtitrlari
- Like/View tracking

✅ **Vocabulary** (`app/dashboard/vocabulary/page.tsx`)
- Vocabulary ro'yxati (CEFR level bo'yicha)
- Idioms ro'yxati
- User progress

✅ **Tests** (`app/dashboard/tests/page.tsx`)
- Mock tests ro'yxati
- Test natijalari
- Premium access check

✅ **Practice** (`app/dashboard/practice/page.tsx`)
- AI conversation sessions
- User profile integration

✅ **Friends** (`app/dashboard/friends/page.tsx`)
- Friends ro'yxati
- Friend requests
- Accept/Reject

✅ **Leaderboard** (`app/dashboard/leaderboard/page.tsx`)
- Top users by XP
- User rank
- Friends highlighting

✅ **Teachers** (`app/dashboard/teachers/page.tsx`)
- Teachers ro'yxati
- Teacher detali
- Lesson booking

✅ **Auth** (`app/auth/login/page.tsx`, `app/auth/sign-up/page.tsx`)
- Login/Register backendga ulangan
- Error handling yaxshilandi

### 3. Error Handling

Barcha sahifalarda:
- Loading states
- Error messages
- Fallback UI

### 4. Environment Variables

`.env.local` fayl yarating:

```bash
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
```

### 5. Token Management

Tokenlar `localStorage` da saqlanadi:
- `access_token` - JWT token
- Avtomatik header qo'shiladi barcha requestlarda

### 6. Features

✅ Real-time data fetching
✅ Loading states
✅ Error handling
✅ Type safety (TypeScript)
✅ Responsive design
✅ Dark mode support
