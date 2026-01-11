from typing import List
from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.practice import ConversationSession
from app.models.user import User
from app.routers.users import get_current_user
from app.schemas.practice import (
    ConversationSessionCreate,
    ConversationSessionOut,
    ConversationMessageCreate,
)


router = APIRouter()


@router.post("/sessions", response_model=ConversationSessionOut)
def create_conversation_session(
    data: ConversationSessionCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Create a new conversation session"""
    # Check subscription limits
    if current_user.subscription_tier == "free":
        # Check daily limit (5 conversations per day)
        today = datetime.utcnow().date()
        today_sessions = (
            db.query(ConversationSession)
            .filter(
                ConversationSession.user_id == current_user.id,
                ConversationSession.created_at >= datetime.combine(today, datetime.min.time())
            )
            .count()
        )
        if today_sessions >= 5:
            raise HTTPException(
                status_code=403,
                detail="Daily limit reached. Upgrade to premium for unlimited conversations."
            )
    
    session = ConversationSession(
        user_id=current_user.id,
        topic=data.topic,
        cefr_level=data.cefr_level,
        messages=[],
        corrections=[],
    )
    db.add(session)
    db.commit()
    db.refresh(session)
    return session


@router.get("/sessions", response_model=List[ConversationSessionOut])
def get_my_sessions(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
    limit: int = 20,
):
    """Get user's conversation sessions"""
    sessions = (
        db.query(ConversationSession)
        .filter(ConversationSession.user_id == current_user.id)
        .order_by(ConversationSession.created_at.desc())
        .limit(limit)
        .all()
    )
    return sessions


@router.get("/sessions/{session_id}", response_model=ConversationSessionOut)
def get_session(
    session_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Get conversation session by ID"""
    session = (
        db.query(ConversationSession)
        .filter(
            ConversationSession.id == session_id,
            ConversationSession.user_id == current_user.id
        )
        .first()
    )
    if not session:
        raise HTTPException(status_code=404, detail="Session not found")
    return session


@router.post("/sessions/{session_id}/message")
def add_message(
    session_id: int,
    data: ConversationMessageCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Add a message to conversation session"""
    session = (
        db.query(ConversationSession)
        .filter(
            ConversationSession.id == session_id,
            ConversationSession.user_id == current_user.id
        )
        .first()
    )
    if not session:
        raise HTTPException(status_code=404, detail="Session not found")
    
    if not session.messages:
        session.messages = []
    
    # Add user message
    session.messages.append({
        "role": "user",
        "content": data.content,
        "timestamp": datetime.utcnow().isoformat(),
    })
    
    # TODO: Here you would call your AI service to generate response
    # For now, return a mock response
    ai_response = f"I understand you said: '{data.content}'. This is a mock response. In production, this would call your AI service."
    
    session.messages.append({
        "role": "assistant",
        "content": ai_response,
        "timestamp": datetime.utcnow().isoformat(),
    })
    
    db.commit()
    db.refresh(session)
    return {"message": ai_response, "session": session}


@router.post("/sessions/{session_id}/end")
def end_session(
    session_id: int,
    ai_score: float | None = None,
    ai_feedback: str | None = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """End a conversation session"""
    session = (
        db.query(ConversationSession)
        .filter(
            ConversationSession.id == session_id,
            ConversationSession.user_id == current_user.id
        )
        .first()
    )
    if not session:
        raise HTTPException(status_code=404, detail="Session not found")
    
    session.ended_at = datetime.utcnow()
    if session.created_at and session.ended_at:
        duration = (session.ended_at - session.created_at).total_seconds()
        session.duration_seconds = int(duration)
    
    if ai_score is not None:
        session.ai_score = ai_score
    if ai_feedback:
        session.ai_feedback = ai_feedback
    
    # Award XP
    if ai_score:
        xp_earned = int(ai_score * 10)  # 10 XP per score point
        current_user.xp_points += xp_earned
    
    db.commit()
    db.refresh(session)
    return session
