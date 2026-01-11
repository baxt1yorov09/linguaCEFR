from datetime import datetime
from typing import Optional

from pydantic import BaseModel


class VocabularyBase(BaseModel):
    word: str
    definition: str
    example_sentence: Optional[str] = None
    part_of_speech: Optional[str] = None
    pronunciation: Optional[str] = None
    audio_url: Optional[str] = None
    cefr_level: str
    category: Optional[str] = None


class VocabularyOut(VocabularyBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


class IdiomBase(BaseModel):
    phrase: str
    meaning: str
    example_sentence: Optional[str] = None
    origin: Optional[str] = None
    cefr_level: str
    category: Optional[str] = None


class IdiomOut(IdiomBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


class UserVocabularyOut(BaseModel):
    id: int
    vocabulary_id: int
    mastery_level: int
    times_reviewed: int
    last_reviewed_at: Optional[datetime] = None
    next_review_at: Optional[datetime] = None
    vocabulary: VocabularyOut

    class Config:
        from_attributes = True
