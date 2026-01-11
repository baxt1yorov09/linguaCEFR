from typing import List
from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.db.session import get_db
from app.models.user import User
from app.models.friendship import Friendship
from app.models.achievement import UserAchievement
from app.routers.users import get_current_user
from pydantic import BaseModel


router = APIRouter()


class LeaderboardEntry(BaseModel):
    rank: int
    user_id: int
    full_name: str
    avatar_url: str | None
    current_level: str
    xp_points: int
    streak_days: int
    achievements_count: int
    is_friend: bool
    is_current_user: bool


@router.get("/", response_model=List[LeaderboardEntry])
def get_leaderboard(
    limit: int = Query(50, ge=1, le=100),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Get leaderboard by XP points"""
    # Get top users
    top_users = (
        db.query(User)
        .filter(User.is_active == True)
        .order_by(User.xp_points.desc())
        .limit(limit)
        .all()
    )
    
    # Get user's friends
    friend_ids = set()
    friendships = (
        db.query(Friendship)
        .filter(
            ((Friendship.user_id == current_user.id) | (Friendship.friend_id == current_user.id)),
            Friendship.status == "accepted"
        )
        .all()
    )
    for f in friendships:
        if f.user_id == current_user.id:
            friend_ids.add(f.friend_id)
        else:
            friend_ids.add(f.user_id)
    
    # Get achievement counts
    achievement_counts = (
        db.query(UserAchievement.user_id, func.count(UserAchievement.id).label("count"))
        .group_by(UserAchievement.user_id)
        .all()
    )
    achievement_map = {uid: count for uid, count in achievement_counts}
    
    # Build leaderboard
    leaderboard = []
    for index, user in enumerate(top_users, 1):
        leaderboard.append(LeaderboardEntry(
            rank=index,
            user_id=user.id,
            full_name=user.full_name or "Anonymous",
            avatar_url=user.avatar_url,
            current_level=user.cefr_level or "A1",
            xp_points=user.xp_points,
            streak_days=user.streak_days,
            achievements_count=achievement_map.get(user.id, 0),
            is_friend=user.id in friend_ids,
            is_current_user=user.id == current_user.id,
        ))
    
    return leaderboard
