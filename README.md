# 🚀 Support CRM

A full-stack Customer Support CRM application built with **FastAPI**, **React**, **SQLite**, and **Tailwind CSS**.

---

## 🌐 Live Demo

### Frontend
https://support-crm-shehzad1.vercel.app/frontend

### Backend API
https://support-crm-production-e04a.up.railway.app

### API Documentation
https://support-crm-production-e04a.up.railway.app/docs

---

## 📂 GitHub Repository

https://github.com/Shehzad25/Support-crm

---

## ✨ Features

- ✅ Create Support Tickets
- ✅ View All Tickets
- ✅ Search Tickets
- ✅ Filter Tickets by Status
- ✅ View Ticket Details
- ✅ Update Ticket Status
- ✅ Delete Tickets
- ✅ Responsive UI
- ✅ REST API using FastAPI

---

## 🛠 Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- Axios
- React Router
- React Hot Toast

### Backend
- FastAPI
- SQLAlchemy
- Pydantic
- Uvicorn

### Database
- SQLite

### Deployment
- Frontend → Vercel
- Backend → Railway

---

## Installation

### Backend

```bash
cd backend

python -m venv .venv

.venv\Scripts\activate

pip install -r requirements.txt

uvicorn app.main:app --reload
```

Backend

```
http://127.0.0.1:8000
```

Swagger

```
http://127.0.0.1:8000/docs
```

---

### Frontend

```bash
cd frontend

npm install

npm run dev
```

Frontend

```
http://localhost:5173
```

---

## API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | /api/tickets | Get all tickets |
| GET | /api/tickets/{id} | Get ticket |
| POST | /api/tickets | Create ticket |
| PUT | /api/tickets/{id} | Update ticket |
| DELETE | /api/tickets/{id} | Delete ticket |

---

## Future Improvements

- Authentication
- Pagination
- Email Notifications
- File Attachments
- Analytics Dashboard
- Role Based Access

---

## Author

**Shehzad Khan**

GitHub: https://github.com/Shehzad25
