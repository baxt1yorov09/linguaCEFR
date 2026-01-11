from datetime import datetime
from typing import Any

from sqlalchemy import String, Integer, DateTime, ForeignKey, Text, Numeric, JSON
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.session import Base


class ConversationSession(Base):
    __tablename__ = "conversation_sessions"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    user_id: Mapped[int] = mapped_column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    topic: Mapped[str | None] = mapped_column(String(255), nullable=True)
    cefr_level: Mapped[str] = mapped_column(String(10), nullable=False)  # A1-C2
    messages: Mapped[list[dict[str, Any]] | None] = mapped_column(JSON, nullable=True)  # JSON array
    corrections: Mapped[list[dict[str, Any]] | None] = mapped_column(JSON, nullable=True)  # JSON array
    duration_seconds: Mapped[int | None] = mapped_column(Integer, nullable=True)
    ai_score: Mapped[Numeric | None] = mapped_column(Numeric(5, 2), nullable=True)
    ai_feedback: Mapped[str | None] = mapped_column(Text, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    ended_at: Mapped[datetime | None] = mapped_column(DateTime, nullable=True)

    # Relationships
    user = relationship("User", back_populates="conversation_sessions")
