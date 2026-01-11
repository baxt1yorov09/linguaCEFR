from datetime import datetime
from typing import Optional, Any

from pydantic import BaseModel


class ConversationMessage(BaseModel):
    role: str  # user or assistant
    content: str
    timestamp: str


class Correction(BaseModel):
    original: str
    corrected: str
    explanation: str


class ConversationSessionCreate(BaseModel):
    topic: Optional[str] = None
    cefr_level: str


class ConversationSessionOut(BaseModel):
    id: int
    user_id: int
    topic: Optional[str] = None
    cefr_level: str
    messages: Optional[list[dict[str, Any]]] = None
    corrections: Optional[list[dict[str, Any]]] = None
    duration_seconds: Optional[int] = None
    ai_score: Optional[float] = None
    ai_feedback: Optional[str] = None
    created_at: datetime
    ended_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class ConversationMessageCreate(BaseModel):
    content: str
    session_id: int
