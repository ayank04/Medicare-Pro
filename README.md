# MediCare Pro - Hospital Management System

MediCare Pro is a modern, full-stack Hospital Management System designed to streamline healthcare operations. It provides a comprehensive platform for managing patients, doctors, appointments, and billing with a premium user interface.

## 🚀 Features

- **Patient Portal**: Profile management, appointment booking, and medical history.
- **Doctor Dashboard**: Manage appointments, patient details, and consultations.
- **Admin Panel**: Overview of hospital statistics, doctor management, and system configuration.
- **Appointment System**: Seamless booking and scheduling with real-time status updates.
- **Billing & Invoicing**: Automated billing generation with tax calculations and digital receipts.
- **Authentication**: Secure login and role-based access control (RBAC).
- **Responsive Design**: Optimized for both desktop and mobile viewing.

## 🛠️ Tech Stack

- **Frontend**: React.js, TypeScript, Vite, Tailwind CSS, Lucide Icons, Framer Motion.
- **Backend**: FastAPI (Python), SQLAlchemy ORM.
- **Database**: MySQL.
- **State Management**: React Hooks & Context API.
- **Styling**: Tailwind CSS with "Operational Dark Luxury" aesthetics.

## 📁 Project Structure

```text
├── backend/            # FastAPI application
│   ├── app/            # Core logic, routers, models, schemas
│   ├── seed_data.py    # Scripts for database initialization
│   └── ...
├── frontend/           # React + Vite application
│   ├── src/            # Components, pages, hooks, utils
│   ├── public/         # Static assets
│   └── ...
├── schema.sql          # Database schema definitions
└── README.md           # Project documentation
```

## ⚙️ Setup Instructions

### Backend Setup
1. Navigate to the `backend` directory.
2. Create a virtual environment: `python -m venv venv`
3. Activate the virtual environment:
   - Windows: `venv\Scripts\activate`
   - Mac/Linux: `source venv/bin/activate`
4. Install dependencies: `pip install fastapi uvicorn sqlalchemy pymysql`
5. Configure your MySQL database in `app/database.py`.
6. Run the server: `uvicorn app.main:app --reload`

### Frontend Setup
1. Navigate to the `frontend` directory.
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`

### Database Setup
1. Create a MySQL database named `hospital_db`.
2. Import the `schema.sql` to set up tables and triggers.
3. (Optional) Run seeding scripts in `backend/` to populate initial data.

## 📄 License
This project is for educational purposes.
