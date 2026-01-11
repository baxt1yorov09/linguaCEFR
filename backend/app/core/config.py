from pydantic import BaseModel


class Settings(BaseModel):
    PROJECT_NAME: str = "linguaCEFR API"
    API_V1_STR: str = "/api/v1"

    POSTGRES_HOST: str = "localhost"
    POSTGRES_PORT: int = 5433
    POSTGRES_DB: str = "linguacefr"
    POSTGRES_USER: str = "postgres"
    POSTGRES_PASSWORD: str = "Sardor_2010"  # ⬅️ pgAdmin’da qo‘ygan paroling

    JWT_SECRET_KEY: str = "CHANGE_ME_SUPER_SECRET_JWT_KEY"
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24

    # Email settings
    SMTP_SERVER: str = "smtp.gmail.com"
    SMTP_PORT: int = 587
    SMTP_USERNAME: str = ""
    SMTP_PASSWORD: str = ""
    EMAIL_FROM: str = "noreply@linguacefr.com"
    EMAIL_FROM_NAME: str = "LinguaCEFR"

    @property
    def SQLALCHEMY_DATABASE_URI(self) -> str:
        return (
            f"postgresql://{self.POSTGRES_USER}:"
            f"{self.POSTGRES_PASSWORD}@{self.POSTGRES_HOST}:"
            f"{self.POSTGRES_PORT}/{self.POSTGRES_DB}"
        )


settings = Settings()
