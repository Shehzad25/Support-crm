from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine
from app.models.ticket import Ticket
from app.routers.ticket import router as ticket_router

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Support CRM API",
    version="1.0.0"
)

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(ticket_router)


@app.get("/")
def home():
    return {"message": "Support CRM API is running 🚀"}