from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.friendship import Friendship
from app.models.user import User
from app.routers.users import get_current_user
from pydantic import BaseModel


router = APIRouter()


class FriendRequestCreate(BaseModel):
    friend_id: int


class FriendshipOut(BaseModel):
    id: int
    user_id: int
    friend_id: int
    status: str
    created_at: str
    accepted_at: str | None = None
    friend: dict | None = None  # User profile

    class Config:
        from_attributes = True


@router.get("/", response_model=List[FriendshipOut])
def get_friends(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Get user's accepted friends"""
    friendships = (
        db.query(Friendship)
        .filter(
            ((Friendship.user_id == current_user.id) | (Friendship.friend_id == current_user.id)),
            Friendship.status == "accepted"
        )
        .all()
    )
    
    result = []
    for f in friendships:
        friend_id = f.friend_id if f.user_id == current_user.id else f.user_id
        friend = db.query(User).filter(User.id == friend_id).first()
        friend_data = {
            "id": friend.id,
            "full_name": friend.full_name,
            "avatar_url": friend.avatar_url,
            "cefr_level": friend.cefr_level,
            "xp_points": friend.xp_points,
        } if friend else None
        
        result.append(FriendshipOut(
            id=f.id,
            user_id=f.user_id,
            friend_id=f.friend_id,
            status=f.status,
            created_at=f.created_at.isoformat(),
            accepted_at=f.accepted_at.isoformat() if f.accepted_at else None,
            friend=friend_data,
        ))
    
    return result


@router.get("/requests", response_model=List[FriendshipOut])
def get_friend_requests(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Get pending friend requests (received)"""
    requests = (
        db.query(Friendship)
        .filter(
            Friendship.friend_id == current_user.id,
            Friendship.status == "pending"
        )
        .all()
    )
    
    result = []
    for r in requests:
        requester = db.query(User).filter(User.id == r.user_id).first()
        requester_data = {
            "id": requester.id,
            "full_name": requester.full_name,
            "avatar_url": requester.avatar_url,
            "cefr_level": requester.cefr_level,
        } if requester else None
        
        result.append(FriendshipOut(
            id=r.id,
            user_id=r.user_id,
            friend_id=r.friend_id,
            status=r.status,
            created_at=r.created_at.isoformat(),
            friend=requester_data,
        ))
    
    return result


@router.post("/request", response_model=FriendshipOut)
def send_friend_request(
    data: FriendRequestCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Send a friend request"""
    if data.friend_id == current_user.id:
        raise HTTPException(status_code=400, detail="Cannot add yourself as friend")
    
    friend = db.query(User).filter(User.id == data.friend_id).first()
    if not friend:
        raise HTTPException(status_code=404, detail="User not found")
    
    # Check if friendship already exists
    existing = (
        db.query(Friendship)
        .filter(
            ((Friendship.user_id == current_user.id) & (Friendship.friend_id == data.friend_id)) |
            ((Friendship.user_id == data.friend_id) & (Friendship.friend_id == current_user.id))
        )
        .first()
    )
    
    if existing:
        raise HTTPException(status_code=400, detail="Friendship already exists")
    
    friendship = Friendship(
        user_id=current_user.id,
        friend_id=data.friend_id,
        status="pending",
    )
    db.add(friendship)
    db.commit()
    db.refresh(friendship)
    
    friend_data = {
        "id": friend.id,
        "full_name": friend.full_name,
        "avatar_url": friend.avatar_url,
        "cefr_level": friend.cefr_level,
    }
    
    return FriendshipOut(
        id=friendship.id,
        user_id=friendship.user_id,
        friend_id=friendship.friend_id,
        status=friendship.status,
        created_at=friendship.created_at.isoformat(),
        friend=friend_data,
    )


@router.post("/requests/{request_id}/accept")
def accept_friend_request(
    request_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Accept a friend request"""
    from datetime import datetime
    
    friendship = (
        db.query(Friendship)
        .filter(
            Friendship.id == request_id,
            Friendship.friend_id == current_user.id,
            Friendship.status == "pending"
        )
        .first()
    )
    
    if not friendship:
        raise HTTPException(status_code=404, detail="Friend request not found")
    
    friendship.status = "accepted"
    friendship.accepted_at = datetime.utcnow()
    db.commit()
    db.refresh(friendship)
    
    return {"success": True, "message": "Friend request accepted"}


@router.post("/requests/{request_id}/reject")
def reject_friend_request(
    request_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Reject a friend request"""
    friendship = (
        db.query(Friendship)
        .filter(
            Friendship.id == request_id,
            Friendship.friend_id == current_user.id,
            Friendship.status == "pending"
        )
        .first()
    )
    
    if not friendship:
        raise HTTPException(status_code=404, detail="Friend request not found")
    
    db.delete(friendship)
    db.commit()
    
    return {"success": True, "message": "Friend request rejected"}
