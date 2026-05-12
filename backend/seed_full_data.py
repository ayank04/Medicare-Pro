import random
from datetime import date, timedelta
from app.database import SessionLocal
from app.models import Patient, Doctor, Appointment, Billing

def seed_full_data():
    db = SessionLocal()
    
    doctors = db.query(Doctor).all()
    if not doctors:
        print("Error: No doctors found. Please run seed_doctors.py first.")
        return

    # 1. Add 8 Indian Patients
    patient_data = [
        {"name": "Amit Kumar", "age": 28, "gender": "Male", "phone": "9988776601", "address": "Indiranagar, Bangalore", "blood_group": "O+"},
        {"name": "Priya Sharma", "age": 32, "gender": "Female", "phone": "9988776602", "address": "Andheri East, Mumbai", "blood_group": "A+"},
        {"name": "Rajesh Iyer", "age": 45, "gender": "Male", "phone": "9988776603", "address": "Adyar, Chennai", "blood_group": "B+"},
        {"name": "Sneha Reddy", "age": 24, "gender": "Female", "phone": "9988776604", "address": "Banjara Hills, Hyderabad", "blood_group": "AB+"},
        {"name": "Vikram Singh", "age": 50, "gender": "Male", "phone": "9988776605", "address": "Civil Lines, Delhi", "blood_group": "O-"},
        {"name": "Anjali Gupta", "age": 29, "gender": "Female", "phone": "9988776606", "address": "Salt Lake, Kolkata", "blood_group": "B-"},
        {"name": "Rohan Das", "age": 38, "gender": "Male", "phone": "9988776607", "address": "Pune Station, Pune", "blood_group": "A-"},
        {"name": "Meera Nair", "age": 31, "gender": "Female", "phone": "9988776608", "address": "MG Road, Kochi", "blood_group": "O+"}
    ]

    new_patients = []
    for p in patient_data:
        existing = db.query(Patient).filter(Patient.name == p["name"]).first()
        if not existing:
            patient = Patient(**p)
            db.add(patient)
            new_patients.append(patient)
        else:
            new_patients.append(existing)
    
    db.commit()

    # 2. Add Varied Appointments & Bills
    times = ["09:00", "10:30", "11:45", "14:00", "15:30", "17:00"]
    statuses = ["Scheduled", "Completed", "Cancelled"]
    
    for i, p in enumerate(new_patients):
        # Assign 1-3 random appointments per patient
        num_apps = random.randint(1, 3)
        selected_docs = random.sample(doctors, min(num_apps, len(doctors)))
        
        for doc in selected_docs:
            # Vary dates: some past, some today, some future
            day_offset = random.randint(-5, 5)
            app_date = date.today() + timedelta(days=day_offset)
            status = random.choice(statuses) if day_offset <= 0 else "Scheduled"
            
            app = Appointment(
                patient_id=p.patient_id,
                doctor_id=doc.doctor_id,
                appointment_date=app_date,
                appointment_time=random.choice(times),
                status=status,
                reason="Regular Checkup"
            )
            db.add(app)
            db.flush() # Get app_id

            # 3. Add Billing for some appointments
            if random.random() > 0.3: # 70% chance of a bill
                amount = random.randint(500, 5000)
                bill = Billing(
                    patient_id=p.patient_id,
                    amount=amount,
                    tax=amount * 0.18,
                    payment_status="Paid" if status == "Completed" else "Pending",
                    payment_method=random.choice(["UPI", "Card", "Cash"])
                )
                db.add(bill)

    db.commit()
    db.close()
    print("8 Patients with varied bookings and bills added successfully!")

if __name__ == "__main__":
    seed_full_data()
