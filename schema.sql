-- Create Database
CREATE DATABASE IF NOT EXISTS hospital_db;
USE hospital_db;

-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(100) NOT NULL,
    role ENUM('Admin', 'Doctor', 'Patient') NOT NULL,
    full_name VARCHAR(100)
) ENGINE=InnoDB;

-- 2. Patients Table
CREATE TABLE IF NOT EXISTS patients (
    patient_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNIQUE,
    name VARCHAR(100) NOT NULL,
    age INT NOT NULL,
    gender ENUM('Male', 'Female', 'Other') NOT NULL,
    phone VARCHAR(15) NOT NULL,
    address TEXT,
    blood_group VARCHAR(5),
    email VARCHAR(100),
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- 3. Doctors Table
CREATE TABLE IF NOT EXISTS doctors (
    doctor_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNIQUE,
    name VARCHAR(100) NOT NULL,
    specialization VARCHAR(100) NOT NULL,
    phone VARCHAR(15) NOT NULL,
    experience_years INT DEFAULT 0,
    bio TEXT,
    image_url VARCHAR(255),
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- 4. Appointments Table
CREATE TABLE IF NOT EXISTS appointments (
    appointment_id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT NOT NULL,
    doctor_id INT NOT NULL,
    appointment_date DATE NOT NULL,
    appointment_time TIME NOT NULL,
    status ENUM('Scheduled', 'Completed', 'Cancelled') DEFAULT 'Scheduled',
    reason VARCHAR(255),
    INDEX idx_patient (patient_id),
    INDEX idx_doctor (doctor_id),
    CONSTRAINT fk_app_patient FOREIGN KEY (patient_id) 
        REFERENCES patients(patient_id) 
        ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT fk_app_doctor FOREIGN KEY (doctor_id) 
        REFERENCES doctors(doctor_id) 
        ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB;

-- 5. Billing Table
CREATE TABLE IF NOT EXISTS billing (
    bill_id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT NOT NULL,
    appointment_id INT,
    amount DECIMAL(10, 2) NOT NULL,
    tax DECIMAL(10, 2) DEFAULT 0.00,
    payment_status ENUM('Paid', 'Pending') DEFAULT 'Pending',
    payment_method ENUM('Cash', 'Card', 'UPI', 'Insurance') DEFAULT 'Cash',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_bill_patient (patient_id),
    CONSTRAINT fk_bill_patient FOREIGN KEY (patient_id) 
        REFERENCES patients(patient_id) 
        ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT fk_bill_appointment FOREIGN KEY (appointment_id)
        REFERENCES appointments(appointment_id)
        ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB;

-- 6. Audit Logs Table
CREATE TABLE IF NOT EXISTS audit_logs (
    log_id INT AUTO_INCREMENT PRIMARY KEY,
    table_name VARCHAR(50),
    action VARCHAR(10),
    record_id INT,
    old_value TEXT,
    new_value TEXT,
    changed_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Triggers
DELIMITER //

-- Trigger 1: Auto-calculate 18% GST before billing insert
CREATE TRIGGER before_billing_insert
BEFORE INSERT ON billing
FOR EACH ROW
BEGIN
    SET NEW.tax = NEW.amount * 0.18;
END //


-- Trigger 2: Automatically generate a bill when an appointment is marked as 'Completed'
CREATE TRIGGER after_appointment_update
AFTER UPDATE ON appointments
FOR EACH ROW
BEGIN
    IF OLD.status <> 'Completed' AND NEW.status = 'Completed' THEN
        INSERT INTO billing (patient_id, appointment_id, amount, payment_status)
        VALUES (NEW.patient_id, NEW.appointment_id, 500.00, 'Pending');
    END IF;
END //

-- Trigger 3: Log billing updates for auditing
CREATE TRIGGER after_billing_update
AFTER UPDATE ON billing
FOR EACH ROW
BEGIN
    INSERT INTO audit_logs (table_name, action, record_id, old_value, new_value)
    VALUES ('billing', 'UPDATE', OLD.bill_id, 
            CONCAT('Status: ', OLD.payment_status, ', Method: ', OLD.payment_method),
            CONCAT('Status: ', NEW.payment_status, ', Method: ', NEW.payment_method));
END //

DELIMITER ;


-- Seed Data
-- Passwords are plain text for simplicity in this project
INSERT INTO users (username, password, role, full_name) VALUES
('admin', 'admin123', 'Admin', 'System Administrator'),
('doctor1', 'doc123', 'Doctor', 'Dr. Sarah Smith'),
('patient1', 'pat123', 'Patient', 'John Doe');

INSERT INTO doctors (user_id, name, specialization, phone, experience_years, bio) VALUES
(2, 'Dr. Sarah Smith', 'Cardiology', '9876543210', 12, 'Senior Cardiologist with 12 years of experience in heart surgery.');

INSERT INTO patients (user_id, name, age, gender, phone, address, blood_group) VALUES
(3, 'John Doe', 34, 'Male', '9000000001', '123 Main St, Bangalore', 'O+');
