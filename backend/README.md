## FastAPI Backend for linguaCEFR

### Install dependencies

```bash
cd backend
pip install -r requirements.txt
```

### Environment variables

Create a `.env` file inside `backend/` with:

```bash
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_DB=linguacefr
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres

JWT_SECRET_KEY=CHANGE_ME_SUPER_SECRET_JWT_KEY
```

### Run development server

```bash
uvicorn app.main:app --reload
```

API base URL: `http://localhost:8000/api/v1`

