from datetime import datetime
from typing import Optional, Any

from pydantic import BaseModel


class MockTestBase(BaseModel):
    title: str
    description: Optional[str] = None
    cefr_level: str
    test_type: str  # reading, writing, listening, speaking, full
    duration_minutes: int
    passing_score: int = 70


class MockTestOut(MockTestBase):
    id: int
    total_questions: int
    is_premium: bool
    created_at: datetime

    class Config:
        from_attributes = True


class TestQuestionOut(BaseModel):
    id: int
    test_id: int
    question_type: str
    question_text: str
    options: Optional[list[str]] = None
    points: int
    order_index: int
    audio_url: Optional[str] = None
    image_url: Optional[str] = None

    class Config:
        from_attributes = True


class TestDetailOut(MockTestOut):
    questions: list[TestQuestionOut]


class TestResultCreate(BaseModel):
    test_id: int
    answers: dict[str, Any]
    time_taken_minutes: Optional[int] = None


class TestResultOut(BaseModel):
    id: int
    user_id: int
    test_id: int
    score: int
    total_points: int
    percentage: float
    passed: bool
    ai_feedback: Optional[str] = None
    time_taken_minutes: Optional[int] = None
    completed_at: datetime

    class Config:
        from_attributes = True
