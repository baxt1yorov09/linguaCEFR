from typing import List
from datetime import datetime, timedelta
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.subscription import Subscription, Payment
from app.models.user import User
from app.routers.users import get_current_user
from pydantic import BaseModel


router = APIRouter()


class SubscriptionOut(BaseModel):
    id: int
    user_id: int
    tier: str
    status: str
    started_at: datetime
    expires_at: datetime | None
    auto_renew: bool

    class Config:
        from_attributes = True


class PaymentOut(BaseModel):
    id: int
    user_id: int
    amount: float
    currency: str
    payment_method: str
    status: str
    created_at: datetime

    class Config:
        from_attributes = True


class CreateSubscriptionRequest(BaseModel):
    tier: str  # basic, premium, enterprise
    payment_method: str = "stripe"


@router.get("/current", response_model=SubscriptionOut)
def get_current_subscription(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Get user's current subscription"""
    subscription = (
        db.query(Subscription)
        .filter(Subscription.user_id == current_user.id)
        .first()
    )
    
    if not subscription:
        # Return default free subscription
        return SubscriptionOut(
            id=0,
            user_id=current_user.id,
            tier="free",
            status="active",
            started_at=current_user.created_at,
            expires_at=None,
            auto_renew=False,
        )
    
    return subscription


@router.post("/create", response_model=SubscriptionOut)
def create_subscription(
    data: CreateSubscriptionRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Create a new subscription (after payment)"""
    # In production, verify payment first
    # For now, create subscription directly
    
    tier_prices = {
        "basic": 9.99,
        "premium": 19.99,
        "enterprise": 99.99,
    }
    
    if data.tier not in tier_prices:
        raise HTTPException(status_code=400, detail="Invalid subscription tier")
    
    # Check if user already has active subscription
    existing = (
        db.query(Subscription)
        .filter(
            Subscription.user_id == current_user.id,
            Subscription.status == "active"
        )
        .first()
    )
    
    if existing:
        # Update existing
        existing.tier = data.tier
        existing.status = "active"
        existing.expires_at = datetime.utcnow() + timedelta(days=30)
        existing.auto_renew = True
        db.commit()
        db.refresh(existing)
        
        # Update user
        current_user.subscription_tier = data.tier
        current_user.subscription_expires_at = existing.expires_at
        db.commit()
        
        return existing
    
    # Create new subscription
    subscription = Subscription(
        user_id=current_user.id,
        tier=data.tier,
        status="active",
        expires_at=datetime.utcnow() + timedelta(days=30),
        auto_renew=True,
    )
    db.add(subscription)
    
    # Create payment record
    payment = Payment(
        user_id=current_user.id,
        amount=tier_prices[data.tier],
        currency="USD",
        payment_method=data.payment_method,
        status="completed",
        completed_at=datetime.utcnow(),
    )
    db.add(payment)
    
    # Update user
    current_user.subscription_tier = data.tier
    current_user.subscription_expires_at = subscription.expires_at
    
    db.commit()
    db.refresh(subscription)
    return subscription


@router.get("/payments", response_model=List[PaymentOut])
def get_payment_history(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Get user's payment history"""
    payments = (
        db.query(Payment)
        .filter(Payment.user_id == current_user.id)
        .order_by(Payment.created_at.desc())
        .all()
    )
    return payments
