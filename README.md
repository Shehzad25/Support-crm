# 🚀 Support CRM

A full-stack Customer Support CRM application built with **FastAPI**, **React**, and **SQLite**. The application allows users to create, manage, update, search, filter, and delete customer support tickets through a clean and responsive interface.

---

## 📌 Features

- ✅ Create Support Tickets
- ✅ View All Tickets
- ✅ Update Ticket Status
- ✅ Delete Tickets
- ✅ Search Tickets
- ✅ Filter Tickets by Status
- ✅ Auto-Generated Ticket IDs (TKT-001, TKT-002, ...)
- ✅ Responsive User Interface
- ✅ Toast Notifications
- ✅ Loading State
- ✅ Empty State Handling

---

## 🛠️ Tech Stack

### Frontend
- React
- Vite
- Tailwind CSS
- Axios
- React Router DOM
- React Hot Toast

### Backend
- FastAPI
- SQLAlchemy
- Pydantic
- SQLite
- Uvicorn

---

## 📂 Project Structure

```
Support-crm/
│
├── backend/
│   ├── app/
│   │   ├── models/
│   │   ├── routers/
│   │   ├── schemas/
│   │   ├── crud.py
│   │   ├── database.py
│   │   └── main.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/Shehzad25/Support-crm.git
```

```bash
cd Support-crm
```

---

## 🔧 Backend Setup

```bash
cd backend
```

Create a virtual environment

```bash
python -m venv venv
```

Activate it

### Windows

```bash
venv\Scripts\activate
```

Install dependencies

```bash
pip install -r requirements.txt
```

Run the backend

```bash
uvicorn app.main:app --reload
```

Backend will start at

```
http://127.0.0.1:8000
```

Swagger Documentation

```
http://127.0.0.1:8000/docs
```

---

## 💻 Frontend Setup

Open another terminal

```bash
cd frontend
```

Install dependencies

```bash
npm install
```

Run the frontend

```bash
npm run dev
```

Frontend will start at

```
http://localhost:5173
```

---

## 📸 Application Screens

- Dashboard
- Create Ticket
- Ticket Details
- Search & Filter
- Update Ticket Status
- Delete Ticket

---

## 🔄 API Endpoints

| Method | Endpoint | Description |
|----------|-----------------------|-----------------------------|
| POST | `/api/tickets` | Create Ticket |
| GET | `/api/tickets` | Get All Tickets |
| GET | `/api/tickets/{id}` | Get Ticket by ID |
| PUT | `/api/tickets/{id}` | Update Ticket Status |
| DELETE | `/api/tickets/{id}` | Delete Ticket |

---

## ✨ Future Improvements

- User Authentication (JWT)
- Role-Based Access Control
- Email Notifications
- Ticket Priority
- Ticket Categories
- Dashboard Analytics
- Pagination
- Sorting
- PostgreSQL Support
- Docker Deployment

---

## 👨‍💻 Author

**Shehzad Khan**

GitHub: https://github.com/Shehzad25

---

## ⭐ If you like this project

Give it a ⭐ on GitHub.
