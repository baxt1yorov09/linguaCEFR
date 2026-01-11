from datetime import datetime
from typing import Optional

from pydantic import BaseModel


class TeacherOut(BaseModel):
    id: int
    user_id: Optional[int] = None
    full_name: str
    email: str
    bio: Optional[str] = None
    avatar_url: Optional[str] = None
    specializations: Optional[list[str]] = None
    languages: Optional[list[str]] = None
    cefr_levels_taught: Optional[list[str]] = None
    hourly_rate: float
    currency: str
    rating: float
    total_reviews: int
    total_lessons: int
    is_verified: bool
    is_available: bool
    timezone: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True


class LessonBookingCreate(BaseModel):
    teacher_id: int
    scheduled_at: datetime
    duration_minutes: int = 60
    notes: Optional[str] = None


class LessonBookingOut(BaseModel):
    id: int
    student_id: int
    teacher_id: int
    scheduled_at: datetime
    duration_minutes: int
    status: str
    meeting_url: Optional[str] = None
    notes: Optional[str] = None
    student_rating: Optional[int] = None
    student_review: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True
