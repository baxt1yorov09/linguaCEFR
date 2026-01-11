from typing import List

from pydantic import BaseModel


class MovieBase(BaseModel):
    title: str
    scene: str
    duration: str
    difficulty: str
    category: str
    thumbnail: str
    description: str
    level: str


class MovieCreate(MovieBase):
    pass


class MovieOut(MovieBase):
    id: int
    likes: int
    views: int

    class Config:
        from_attributes = True


class SubtitleBase(BaseModel):
    start: float
    end: float
    english: str
    uzbek: str
    phrases: list[str]


class SubtitleOut(SubtitleBase):
    id: int

    class Config:
        from_attributes = True


class MovieDetail(BaseModel):
    movie: MovieOut
    subtitles: List[SubtitleOut]

