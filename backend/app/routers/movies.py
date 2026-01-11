from typing import List

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.movie import Movie, MovieSubtitle
from app.schemas.movie import MovieOut, MovieDetail, SubtitleOut


router = APIRouter()


@router.get("/", response_model=List[MovieOut])
def list_movies(
    db: Session = Depends(get_db),
    level: str | None = Query(None, description="Filter by CEFR level range, e.g. B1-B2"),
    category: str | None = Query(None, description="Filter by category, e.g. Drama"),
):
    query = db.query(Movie)
    if level:
        query = query.filter(Movie.level == level)
    if category:
        query = query.filter(Movie.category == category)
    movies = query.order_by(Movie.created_at.desc()).all()
    return movies


@router.get("/{movie_id}", response_model=MovieDetail)
def get_movie_detail(movie_id: int, db: Session = Depends(get_db)):
    movie = db.query(Movie).filter(Movie.id == movie_id).first()
    if not movie:
        raise HTTPException(status_code=404, detail="Movie not found")

    subtitles = (
        db.query(MovieSubtitle)
        .filter(MovieSubtitle.movie_id == movie_id)
        .order_by(MovieSubtitle.start.asc())
        .all()
    )

    # Convert comma-separated phrases -> list
    subtitles_out: list[SubtitleOut] = []
    for sub in subtitles:
        phrases = [p.strip() for p in sub.phrases.split(",") if p.strip()]
        subtitles_out.append(
            SubtitleOut(
                id=sub.id,
                start=sub.start,
                end=sub.end,
                english=sub.english,
                uzbek=sub.uzbek,
                phrases=phrases,
            )
        )

    return MovieDetail(
        movie=movie,
        subtitles=subtitles_out,
    )


@router.post("/{movie_id}/view", response_model=MovieOut)
def increment_movie_view(movie_id: int, db: Session = Depends(get_db)):
    movie = db.query(Movie).filter(Movie.id == movie_id).first()
    if not movie:
        raise HTTPException(status_code=404, detail="Movie not found")
    movie.views += 1
    db.add(movie)
    db.commit()
    db.refresh(movie)
    return movie


@router.post("/{movie_id}/like", response_model=MovieOut)
def increment_movie_like(movie_id: int, db: Session = Depends(get_db)):
    movie = db.query(Movie).filter(Movie.id == movie_id).first()
    if not movie:
        raise HTTPException(status_code=404, detail="Movie not found")
    movie.likes += 1
    db.add(movie)
    db.commit()
    db.refresh(movie)
    return movie

