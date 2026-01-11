from pydantic import EmailStr

from app.core.config import settings


async def send_verification_email(email: EmailStr, token: str):
    verification_url = f"http://localhost:3000/auth/verify?token={token}"

    # For development, print to console
    print(f"""
=== EMAIL TO {email} ===
Subject: Verify your LinguaCEFR account

Welcome to LinguaCEFR!

Please click the link below to verify your email address:
{verification_url}

This link will expire in 24 hours.

Token: {token}
=== END EMAIL ===
    """)