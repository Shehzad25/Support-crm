from sqlalchemy.orm import Session

from app.models.ticket import Ticket
from app.schemas.ticket import TicketCreate
from sqlalchemy import or_


def create_ticket(db: Session, ticket: TicketCreate):
    last_ticket = (
        db.query(Ticket)
        .order_by(Ticket.id.desc())
        .first()
    )

    if last_ticket:
        last_number = int(last_ticket.ticket_id.split("-")[1])
        next_number = last_number + 1
    else:
        next_number = 1

    ticket_id = f"TKT-{next_number:03d}"

    db_ticket = Ticket(
        ticket_id=ticket_id,
        customer_name=ticket.customer_name,
        customer_email=ticket.customer_email,
        subject=ticket.subject,
        description=ticket.description,
    )

    db.add(db_ticket)
    db.commit()
    db.refresh(db_ticket)

    return db_ticket


def get_all_tickets(db: Session):
    return db.query(Ticket).all()

def get_ticket_by_id(db: Session, ticket_id: int):
    return db.query(Ticket).filter(Ticket.id == ticket_id).first()


def update_ticket_status(db: Session, ticket_id: int, ticket):
    db_ticket = db.query(Ticket).filter(Ticket.id == ticket_id).first()

    if not db_ticket:
        return None

    db_ticket.status = ticket.status

    db.commit()
    db.refresh(db_ticket)

    return db_ticket




def search_tickets(db: Session, search: str = None, status: str = None):
    query = db.query(Ticket)

    if search:
        query = query.filter(
            or_(
                Ticket.customer_name.ilike(f"%{search}%"),
                Ticket.customer_email.ilike(f"%{search}%"),
                Ticket.subject.ilike(f"%{search}%"),
                Ticket.description.ilike(f"%{search}%"),
                Ticket.ticket_id.ilike(f"%{search}%")
            )
        )

    if status:
        query = query.filter(Ticket.status.ilike(status))

    return query.all()