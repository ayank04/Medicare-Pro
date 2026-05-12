
from sqlalchemy import text
from app.database import engine

def fix_db():
    with engine.connect() as conn:
        try:
            conn.execute(text("ALTER TABLE billing ADD COLUMN appointment_id INT;"))
            conn.commit() # SQLAlchemy 2.0 requires explicit commit for some engines
            print("Added column appointment_id")
        except Exception as e:
            print(f"Error adding column: {e}")
            
        try:
            conn.execute(text("ALTER TABLE billing ADD CONSTRAINT fk_billing_appointment FOREIGN KEY (appointment_id) REFERENCES appointments(appointment_id);"))
            conn.commit()
            print("Added foreign key constraint")
        except Exception as e:
            print(f"Error adding constraint: {e}")

if __name__ == "__main__":
    fix_db()
