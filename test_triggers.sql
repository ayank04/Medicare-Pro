-- 1. Test Tax Calculation Trigger
INSERT INTO billing (patient_id, amount, payment_status) VALUES (1, 1000.00, 'Pending');
SELECT * FROM billing WHERE amount = 1000.00; -- Should see tax = 100.00

-- 2. Test Auto-Billing on Appointment Completion
-- First, add an appointment
INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, status)
VALUES (1, 1, CURDATE(), '10:00:00', 'Scheduled');

SET @last_app_id = LAST_INSERT_ID();

-- Update it to 'Completed'
UPDATE appointments SET status = 'Completed' WHERE appointment_id = @last_app_id;

-- Check if a bill was generated
SELECT * FROM billing WHERE appointment_id = @last_app_id;

-- 3. Test Audit Log Trigger
UPDATE billing SET payment_status = 'Paid', payment_method = 'UPI' WHERE amount = 1000.00;
SELECT * FROM audit_logs;
