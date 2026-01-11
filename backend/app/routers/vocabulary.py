from typing import List
from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.vocabulary import Vocabulary, Idiom, UserVocabulary
from app.models.user import User
from app.routers.users import get_current_user
from app.schemas.vocabulary import VocabularyOut, IdiomOut, UserVocabularyOut


router = APIRouter()


@router.get("/", response_model=List[VocabularyOut])
def list_vocabulary(
    cefr_level: str = Query(..., description="CEFR level (A1-C2)"),
    category: str | None = Query(None, description="Filter by category"),
    limit: int = Query(50, ge=1, le=100),
    db: Session = Depends(get_db),
):
    """Get vocabulary list filtered by level"""
    query = db.query(Vocabulary).filter(Vocabulary.cefr_level == cefr_level)
    if category:
        query = query.filter(Vocabulary.category == category)
    vocabulary = query.limit(limit).all()
    return vocabulary


@router.get("/idioms", response_model=List[IdiomOut])
def list_idioms(
    cefr_level: str = Query(..., description="CEFR level (A1-C2)"),
    category: str | None = Query(None, description="Filter by category"),
    limit: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db),
):
    """Get idioms list filtered by level"""
    query = db.query(Idiom).filter(Idiom.cefr_level == cefr_level)
    if category:
        query = query.filter(Idiom.category == category)
    idioms = query.limit(limit).all()
    return idioms


@router.get("/my-progress", response_model=List[UserVocabularyOut])
def get_user_vocabulary_progress(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Get user's vocabulary learning progress"""
    user_vocab = (
        db.query(UserVocabulary)
        .filter(UserVocabulary.user_id == current_user.id)
        .order_by(UserVocabulary.created_at.desc())
        .all()
    )
    return user_vocab


@router.post("/{vocabulary_id}/review")
def review_vocabulary(
    vocabulary_id: int,
    correct: bool,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Mark vocabulary as reviewed (for spaced repetition)"""
    from datetime import datetime, timedelta
    
    user_vocab = (
        db.query(UserVocabulary)
        .filter(
            UserVocabulary.user_id == current_user.id,
            UserVocabulary.vocabulary_id == vocabulary_id
        )
        .first()
    )

    if not user_vocab:
        # Create new entry
        user_vocab = UserVocabulary(
            user_id=current_user.id,
            vocabulary_id=vocabulary_id,
            mastery_level=1 if correct else 0,
            times_reviewed=1,
            last_reviewed_at=datetime.utcnow(),
        )
        db.add(user_vocab)
    else:
        user_vocab.times_reviewed += 1
        user_vocab.last_reviewed_at = datetime.utcnow()
        if correct:
            user_vocab.mastery_level = min(user_vocab.mastery_level + 1, 5)
        else:
            user_vocab.mastery_level = max(user_vocab.mastery_level - 1, 0)

    # Calculate next review (spaced repetition)
    days = [1, 3, 7, 14, 30][min(user_vocab.mastery_level, 4)]
    user_vocab.next_review_at = datetime.utcnow() + timedelta(days=days)

    db.commit()
    db.refresh(user_vocab)
    return {"success": True, "mastery_level": user_vocab.mastery_level}
