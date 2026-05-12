from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import engine, Base
from .routers import patients, doctors, appointments, billing, dashboard, auth

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="MediCare Pro HMS API")

# CORS configuration - Allow Lovable.com and local
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For Lovable, allow all during development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register Routers
app.include_router(auth.router)
app.include_router(patients.router)
app.include_router(doctors.router)
app.include_router(appointments.router)
app.include_router(billing.router)
app.include_router(dashboard.router)

@app.get("/")
def root():
    return {"message": "MediCare Pro Hospital Management System API is running"}
