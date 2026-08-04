from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine
from app.models.ticket import Ticket
from app.routers.ticket import router as ticket_router

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Support CRM API",
    version="1.0.0"
)

# CORS Configuration
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "https://support-crm-ochre-seven.vercel.app",
        "https://support-crm-shehzad1.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# Include Routes
app.include_router(ticket_router)


@app.get("/")
def home():
    return {
        "message": "Support CRM API is running 🚀"
    }