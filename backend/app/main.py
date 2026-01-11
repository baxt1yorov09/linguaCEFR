from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.db.session import Base, engine
from app.routers import (
    auth, users, movies, dashboard, vocabulary, tests, practice,
    friends, leaderboard, teachers, subscription
)


def create_app() -> FastAPI:
    app = FastAPI(
        title=settings.PROJECT_NAME,
        version="1.0.0",
    )

    # CORS – frontend localhost ports (Next.js dev and prod examples)
    origins = [
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ]

    app.add_middleware(
        CORSMiddleware,
        allow_origins=origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    # Create tables (simple for now; could be moved to alembic migrations later)
    Base.metadata.create_all(bind=engine)

    # Routers
    app.include_router(
        auth.router,
        prefix=f"{settings.API_V1_STR}/auth",
        tags=["auth"],
    )
    app.include_router(
        users.router,
        prefix=f"{settings.API_V1_STR}/users",
        tags=["users"],
    )
    app.include_router(
        movies.router,
        prefix=f"{settings.API_V1_STR}/movies",
        tags=["movies"],
    )
    app.include_router(
        dashboard.router,
        prefix=f"{settings.API_V1_STR}/dashboard",
        tags=["dashboard"],
    )
    app.include_router(
        vocabulary.router,
        prefix=f"{settings.API_V1_STR}/vocabulary",
        tags=["vocabulary"],
    )
    app.include_router(
        tests.router,
        prefix=f"{settings.API_V1_STR}/tests",
        tags=["tests"],
    )
    app.include_router(
        practice.router,
        prefix=f"{settings.API_V1_STR}/practice",
        tags=["practice"],
    )
    app.include_router(
        friends.router,
        prefix=f"{settings.API_V1_STR}/friends",
        tags=["friends"],
    )
    app.include_router(
        leaderboard.router,
        prefix=f"{settings.API_V1_STR}/leaderboard",
        tags=["leaderboard"],
    )
    app.include_router(
        teachers.router,
        prefix=f"{settings.API_V1_STR}/teachers",
        tags=["teachers"],
    )
    app.include_router(
        subscription.router,
        prefix=f"{settings.API_V1_STR}/subscription",
        tags=["subscription"],
    )

    @app.get("/health", tags=["health"])
    def health_check():
        return {"status": "ok"}

    return app


app = create_app()

