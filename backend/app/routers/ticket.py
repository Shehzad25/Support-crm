from fastapi import APIRouter, Depends, Query, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.ticket import Ticket
from app.schemas.ticket import TicketCreate, TicketUpdate
from app.crud import (
    create_ticket,
    get_all_tickets,
    get_ticket_by_id,
    update_ticket_status,
    search_tickets,
)

router = APIRouter(
    prefix="/api/tickets",
    tags=["Tickets"]
)


# Create Ticket
@router.post("/")
def create_new_ticket(
    ticket: TicketCreate,
    db: Session = Depends(get_db)
):
    return create_ticket(db, ticket)


# Get All Tickets / Search / Filter
@router.get("/")
def get_tickets(
    search: str | None = Query(default=None),
    status: str | None = Query(default=None),
    db: Session = Depends(get_db)
):
    if search or status:
        return search_tickets(db, search, status)

    return get_all_tickets(db)


# Get Ticket By ID
@router.get("/{ticket_id}")
def get_ticket(
    ticket_id: int,
    db: Session = Depends(get_db)
):
    return get_ticket_by_id(db, ticket_id)


# Update Ticket Status
@router.put("/{ticket_id}")
def update_ticket(
    ticket_id: int,
    ticket: TicketUpdate,
    db: Session = Depends(get_db)
):
    return update_ticket_status(db, ticket_id, ticket)


# Delete Ticket
@router.delete("/{ticket_id}")
def delete_ticket(
    ticket_id: int,
    db: Session = Depends(get_db)
):
    ticket = db.query(Ticket).filter(Ticket.id == ticket_id).first()

    if ticket is None:
        raise HTTPException(
            status_code=404,
            detail="Ticket not found"
        )

    db.delete(ticket)
    db.commit()

    return {
        "message": "Ticket deleted successfully"
    }