from typing import List
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.test import MockTest, TestQuestion, TestResult
from app.models.user import User
from app.routers.users import get_current_user
from app.schemas.test import MockTestOut, TestDetailOut, TestResultCreate, TestResultOut


router = APIRouter()


@router.get("/", response_model=List[MockTestOut])
def list_tests(
    cefr_level: str | None = Query(None, description="Filter by CEFR level"),
    test_type: str | None = Query(None, description="Filter by test type"),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Get list of available mock tests"""
    query = db.query(MockTest)
    
    if cefr_level:
        query = query.filter(MockTest.cefr_level == cefr_level)
    if test_type:
        query = query.filter(MockTest.test_type == test_type)
    
    # Filter premium tests based on subscription
    if current_user.subscription_tier == "free":
        query = query.filter(MockTest.is_premium == False)
    
    tests = query.order_by(MockTest.cefr_level, MockTest.created_at.desc()).all()
    return tests


@router.get("/{test_id}", response_model=TestDetailOut)
def get_test_detail(
    test_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Get test details with questions"""
    test = db.query(MockTest).filter(MockTest.id == test_id).first()
    if not test:
        raise HTTPException(status_code=404, detail="Test not found")
    
    # Check premium access
    if test.is_premium and current_user.subscription_tier == "free":
        raise HTTPException(status_code=403, detail="Premium subscription required")
    
    questions = (
        db.query(TestQuestion)
        .filter(TestQuestion.test_id == test_id)
        .order_by(TestQuestion.order_index)
        .all()
    )
    
    test_data = TestDetailOut.model_validate(test)
    test_data.questions = questions
    return test_data


@router.get("/results/my", response_model=List[TestResultOut])
def get_my_test_results(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Get user's test results"""
    results = (
        db.query(TestResult)
        .filter(TestResult.user_id == current_user.id)
        .order_by(TestResult.completed_at.desc())
        .all()
    )
    return results


@router.post("/{test_id}/submit", response_model=TestResultOut)
def submit_test(
    test_id: int,
    data: TestResultCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Submit test answers and get results"""
    test = db.query(MockTest).filter(MockTest.id == test_id).first()
    if not test:
        raise HTTPException(status_code=404, detail="Test not found")
    
    # Get questions
    questions = (
        db.query(TestQuestion)
        .filter(TestQuestion.test_id == test_id)
        .order_by(TestQuestion.order_index)
        .all()
    )
    
    # Calculate score
    score = 0
    total_points = sum(q.points for q in questions)
    
    for question in questions:
        user_answer = data.answers.get(str(question.id))
        if user_answer and question.correct_answer:
            if user_answer.strip().lower() == question.correct_answer.strip().lower():
                score += question.points
    
    percentage = (score / total_points * 100) if total_points > 0 else 0
    passed = percentage >= test.passing_score
    
    # Create result
    result = TestResult(
        user_id=current_user.id,
        test_id=test_id,
        score=score,
        total_points=total_points,
        percentage=percentage,
        passed=passed,
        answers=data.answers,
        time_taken_minutes=data.time_taken_minutes,
        ai_feedback=f"Great job! You scored {percentage:.1f}%." if passed else f"Keep practicing! You scored {percentage:.1f}%.",
    )
    
    db.add(result)
    
    # Award XP
    xp_earned = int(percentage * 0.5)  # 0.5 XP per percentage point
    current_user.xp_points += xp_earned
    
    db.commit()
    db.refresh(result)
    return result
