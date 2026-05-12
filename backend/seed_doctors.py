from app.database import SessionLocal
from app.models import Doctor

def seed_doctors():
    db = SessionLocal()
    
    # List of sample doctors
    sample_doctors = [
        {"name": "Dr. Rahul Sharma", "specialization": "Neurology", "phone": "9876500001", "experience_years": 10, "bio": "Specialist in brain and nervous system disorders."},
        {"name": "Dr. Emily Chen", "specialization": "Pediatrics", "phone": "9876500002", "experience_years": 8, "bio": "Expert in child healthcare and vaccinations."},
        {"name": "Dr. Arjun Reddy", "specialization": "Orthopedics", "phone": "9876500003", "experience_years": 15, "bio": "Senior surgeon specializing in bone and joint health."},
        {"name": "Dr. Priya Patel", "specialization": "Dermatology", "phone": "9876500004", "experience_years": 6, "bio": "Skin care specialist focusing on clinical dermatology."},
        {"name": "Dr. David Miller", "specialization": "Oncology", "phone": "9876500005", "experience_years": 20, "bio": "Leading oncologist with expertise in cancer treatments."},
        {"name": "Dr. Sofia Garcia", "specialization": "Gynecology", "phone": "9876500006", "experience_years": 12, "bio": "Dedicated to women's health and prenatal care."},
        {"name": "Dr. Michael Wong", "specialization": "Ophthalmology", "phone": "9876500007", "experience_years": 9, "bio": "Eye specialist focusing on corrective surgeries."},
        {"name": "Dr. Aisha Khan", "specialization": "ENT", "phone": "9876500008", "experience_years": 7, "bio": "Specialist in Ear, Nose, and Throat treatments."},
        {"name": "Dr. James Wilson", "specialization": "Psychiatry", "phone": "9876500009", "experience_years": 11, "bio": "Focusing on mental health and behavioral therapy."},
        {"name": "Dr. Ananya Iyer", "specialization": "Endocrinology", "phone": "9876500010", "experience_years": 5, "bio": "Specialist in hormonal and metabolic disorders."}
    ]

    for doc_data in sample_doctors:
        # Check if doctor already exists by name
        existing = db.query(Doctor).filter(Doctor.name == doc_data["name"]).first()
        if not existing:
            new_doc = Doctor(**doc_data)
            db.add(new_doc)
    
    db.commit()
    db.close()
    print("10 Sample doctors added successfully!")

if __name__ == "__main__":
    seed_doctors()
