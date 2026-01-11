from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from jose import JWTError, jwt
from sqlalchemy.orm import Session

from app.core.config import settings
from app.db.session import get_db
from app.models.user import User
from app.models.vocabulary import UserVocabulary
from app.models.test import TestResult
from app.models.practice import ConversationSession
from app.models.achievement import UserAchievement
from app.schemas.user import UserOut, UserUpdate, UserProfileOut
from sqlalchemy import func


router = APIRouter()

oauth2_scheme = OAuth2PasswordBearer(tokenUrl=f"{settings.API_V1_STR}/auth/login")


def get_current_user(
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db),
) -> User:
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(
            token,
            settings.JWT_SECRET_KEY,
            algorithms=[settings.JWT_ALGORITHM],
        )
        user_id: str | None = payload.get("sub")
        if user_id is None:
            raise credentials_exception
    except JWTError:
        raise credentials_exception

    user = db.query(User).filter(User.id == int(user_id)).first()
    if user is None:
        raise credentials_exception
    return user


@router.get("/me", response_model=UserOut)
def read_current_user(current_user: User = Depends(get_current_user)):
    return current_user


@router.patch("/me", response_model=UserOut)
def update_current_user(
    data: UserUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    if data.full_name is not None:
        current_user.full_name = data.full_name
    if data.cefr_level is not None:
        current_user.cefr_level = data.cefr_level

    db.add(current_user)
    db.commit()
    db.refresh(current_user)
    return current_user


@router.get("/me/profile", response_model=UserProfileOut)
def get_user_profile(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Get user profile with statistics"""
    words_learned = db.query(func.count(UserVocabulary.id)).filter(
        UserVocabulary.user_id == current_user.id
    ).scalar() or 0

    conversations_completed = db.query(func.count(ConversationSession.id)).filter(
        ConversationSession.user_id == current_user.id
    ).scalar() or 0

    tests_completed = db.query(func.count(TestResult.id)).filter(
        TestResult.user_id == current_user.id
    ).scalar() or 0

    achievements_count = db.query(func.count(UserAchievement.id)).filter(
        UserAchievement.user_id == current_user.id
    ).scalar() or 0

    profile_data = UserProfileOut.model_validate(current_user)
    profile_data.words_learned = words_learned
    profile_data.conversations_completed = conversations_completed
    profile_data.tests_completed = tests_completed
    profile_data.achievements_count = achievements_count

    return profile_data

