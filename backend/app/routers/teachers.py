from typing import List
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.teacher import Teacher, LessonBooking
from app.models.user import User
from app.routers.users import get_current_user
from app.schemas.teacher import TeacherOut, LessonBookingCreate, LessonBookingOut


router = APIRouter()


@router.get("/", response_model=List[TeacherOut])
def list_teachers(
    cefr_level: str | None = Query(None, description="Filter by CEFR level"),
    specialization: str | None = Query(None, description="Filter by specialization"),
    db: Session = Depends(get_db),
):
    """Get list of available teachers"""
    query = db.query(Teacher).filter(Teacher.is_available == True)
    
    if cefr_level:
        # Filter teachers who teach this level
        query = query.filter(Teacher.cefr_levels_taught.contains([cefr_level]))
    
    teachers = query.order_by(Teacher.rating.desc(), Teacher.total_reviews.desc()).all()
    return teachers


@router.get("/{teacher_id}", response_model=TeacherOut)
def get_teacher(
    teacher_id: int,
    db: Session = Depends(get_db),
):
    """Get teacher details"""
    teacher = db.query(Teacher).filter(Teacher.id == teacher_id).first()
    if not teacher:
        raise HTTPException(status_code=404, detail="Teacher not found")
    return teacher


@router.post("/{teacher_id}/book", response_model=LessonBookingOut)
def book_lesson(
    teacher_id: int,
    data: LessonBookingCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Book a lesson with a teacher"""
    teacher = db.query(Teacher).filter(Teacher.id == teacher_id).first()
    if not teacher:
        raise HTTPException(status_code=404, detail="Teacher not found")
    
    if not teacher.is_available:
        raise HTTPException(status_code=400, detail="Teacher is not available")
    
    # Check if time slot is available (simplified - in production, check existing bookings)
    
    booking = LessonBooking(
        student_id=current_user.id,
        teacher_id=teacher_id,
        scheduled_at=data.scheduled_at,
        duration_minutes=data.duration_minutes,
        status="pending",
        notes=data.notes,
    )
    
    db.add(booking)
    db.commit()
    db.refresh(booking)
    return booking


@router.get("/my-bookings", response_model=List[LessonBookingOut])
def get_my_bookings(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Get user's lesson bookings"""
    bookings = (
        db.query(LessonBooking)
        .filter(LessonBooking.student_id == current_user.id)
        .order_by(LessonBooking.scheduled_at.desc())
        .all()
    )
    return bookings
