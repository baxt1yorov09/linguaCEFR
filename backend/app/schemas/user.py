from datetime import datetime
from typing import Optional

from pydantic import BaseModel, EmailStr, field_validator


class UserBase(BaseModel):
    email: EmailStr
    full_name: Optional[str] = None
    cefr_level: Optional[str] = None

    @field_validator("cefr_level")
    @classmethod
    def validate_cefr_level(cls, v: Optional[str]) -> Optional[str]:
        if v is None:
            return v
        allowed = {"A1", "A2", "B1", "B2", "C1", "C2"}
        if v not in allowed:
            raise ValueError("Invalid CEFR level")
        return v


class UserCreate(UserBase):
    password: str


class UserUpdate(BaseModel):
    full_name: Optional[str] = None
    cefr_level: Optional[str] = None


class UserOut(UserBase):
    id: int
    avatar_url: str | None = None
    target_level: str | None = None
    native_language: str | None = None
    subscription_tier: str = "free"
    subscription_expires_at: datetime | None = None
    xp_points: int = 0
    streak_days: int = 0
    last_activity_at: datetime | None = None
    is_active: bool
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class UserProfileOut(UserOut):
    """Extended user profile with stats"""
    words_learned: int = 0
    conversations_completed: int = 0
    tests_completed: int = 0
    achievements_count: int = 0

