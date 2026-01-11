from typing import List
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.db.session import get_db
from app.models.user import User
from app.models.vocabulary import UserVocabulary
from app.models.test import TestResult
from app.models.practice import ConversationSession
from app.models.achievement import UserAchievement
from app.routers.users import get_current_user
from pydantic import BaseModel


router = APIRouter()


class DashboardStats(BaseModel):
    words_learned: int
    conversations_completed: int
    tests_completed: int
    streak_days: int
    total_xp: int
    study_minutes: int = 0  # Mock for now


class RecentActivity(BaseModel):
    id: str
    type: str  # vocabulary, conversation, test
    title: str
    description: str
    timestamp: str
    xp_earned: int


@router.get("/stats", response_model=DashboardStats)
def get_dashboard_stats(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Get dashboard statistics for current user"""
    words_learned = db.query(func.count(UserVocabulary.id)).filter(
        UserVocabulary.user_id == current_user.id
    ).scalar() or 0

    conversations_completed = db.query(func.count(ConversationSession.id)).filter(
        ConversationSession.user_id == current_user.id
    ).scalar() or 0

    tests_completed = db.query(func.count(TestResult.id)).filter(
        TestResult.user_id == current_user.id
    ).scalar() or 0

    return DashboardStats(
        words_learned=words_learned,
        conversations_completed=conversations_completed,
        tests_completed=tests_completed,
        streak_days=current_user.streak_days,
        total_xp=current_user.xp_points,
    )


@router.get("/recent-activity", response_model=List[RecentActivity])
def get_recent_activity(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
    limit: int = 10,
):
    """Get recent activity for current user"""
    # This is a simplified version - in production, you'd have an activity log table
    activities = []
    
    # Get recent test results
    recent_tests = db.query(TestResult).filter(
        TestResult.user_id == current_user.id
    ).order_by(TestResult.completed_at.desc()).limit(limit).all()
    
    for test in recent_tests:
        activities.append(RecentActivity(
            id=f"test_{test.id}",
            type="test",
            title="Mock Test Completed",
            description=f"{test.test_id} - Score: {test.percentage}%",
            timestamp=test.completed_at.isoformat(),
            xp_earned=int(test.percentage * 0.5),  # Mock XP calculation
        ))
    
    return activities[:limit]
