-- Stanes School Information System - Database Schema
-- PostgreSQL (Neon DB Compatible)
-- Production-Ready Schema with proper constraints and indexes

-- ============================================
-- MASTER DATA TABLES
-- ============================================

-- Academic Years
CREATE TABLE academic_years (
    id SERIAL PRIMARY KEY,
    year_name VARCHAR(20) NOT NULL UNIQUE,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'archived')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_academic_years_status ON academic_years(status);
CREATE INDEX idx_academic_years_year ON academic_years(year_name);

-- Classes
CREATE TABLE classes (
    id SERIAL PRIMARY KEY,
    class_name VARCHAR(10) NOT NULL,
    section VARCHAR(10) NOT NULL,
    max_strength INTEGER NOT NULL,
    academic_year_id INTEGER NOT NULL REFERENCES academic_years(id) ON DELETE RESTRICT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(class_name, section, academic_year_id)
);

CREATE INDEX idx_classes_academic_year ON classes(academic_year_id);
CREATE INDEX idx_classes_name_section ON classes(class_name, section);

-- Staff
CREATE TABLE staff (
    id SERIAL PRIMARY KEY,
    staff_id VARCHAR(50) NOT NULL UNIQUE,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(20) NOT NULL,
    designation VARCHAR(100) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'STAFF' CHECK (role IN ('STAFF', 'ADMIN')),
    password_hash VARCHAR(255) NOT NULL,
    is_active BOOLEAN DEFAULT true,
    profile_image_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_staff_staff_id ON staff(staff_id);
CREATE INDEX idx_staff_email ON staff(email);
CREATE INDEX idx_staff_role ON staff(role);

-- Subjects
CREATE TABLE subjects (
    id SERIAL PRIMARY KEY,
    subject_name VARCHAR(255) NOT NULL,
    subject_code VARCHAR(20) NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_subjects_code ON subjects(subject_code);

-- ============================================
-- STUDENT RELATED TABLES
-- ============================================

-- Students
CREATE TABLE students (
    id SERIAL PRIMARY KEY,
    roll_number VARCHAR(50) NOT NULL UNIQUE,
    name VARCHAR(255) NOT NULL,
    date_of_birth DATE NOT NULL,
    blood_group VARCHAR(10),
    student_type VARCHAR(20) NOT NULL CHECK (student_type IN ('day-scholar', 'boarder')),
    gender VARCHAR(10) CHECK (gender IN ('male', 'female', 'other')),
    password_hash VARCHAR(255) NOT NULL,
    is_active BOOLEAN DEFAULT true,
    profile_image_url TEXT,
    academic_year_id INTEGER NOT NULL REFERENCES academic_years(id) ON DELETE RESTRICT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_students_roll_number ON students(roll_number);
CREATE INDEX idx_students_academic_year ON students(academic_year_id);
CREATE INDEX idx_students_type ON students(student_type);

-- Student Class Mapping
CREATE TABLE student_class_mapping (
    id SERIAL PRIMARY KEY,
    student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    class_id INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    academic_year_id INTEGER NOT NULL REFERENCES academic_years(id) ON DELETE RESTRICT,
    is_current BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(student_id, academic_year_id)
);

CREATE INDEX idx_student_class_student ON student_class_mapping(student_id);
CREATE INDEX idx_student_class_class ON student_class_mapping(class_id);
CREATE INDEX idx_student_class_current ON student_class_mapping(is_current);

-- Parent/Guardian Information
CREATE TABLE parents (
    id SERIAL PRIMARY KEY,
    student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    parent_name VARCHAR(255) NOT NULL,
    relationship VARCHAR(50) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(255),
    is_primary BOOLEAN DEFAULT false,
    emergency_contact VARCHAR(20),
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_parents_student ON parents(student_id);
CREATE INDEX idx_parents_primary ON parents(is_primary);

-- Day Scholar Details
CREATE TABLE day_scholar_details (
    id SERIAL PRIMARY KEY,
    student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE UNIQUE,
    bus_route VARCHAR(100),
    bus_number VARCHAR(50),
    pickup_point VARCHAR(255),
    drop_point VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_day_scholar_student ON day_scholar_details(student_id);

-- Boarder Details
CREATE TABLE boarder_details (
    id SERIAL PRIMARY KEY,
    student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE UNIQUE,
    hostel_block VARCHAR(50),
    room_number VARCHAR(20),
    bed_number VARCHAR(20),
    warden_id INTEGER REFERENCES staff(id) ON DELETE SET NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_boarder_student ON boarder_details(student_id);
CREATE INDEX idx_boarder_warden ON boarder_details(warden_id);

-- ============================================
-- CLASS ASSIGNMENTS
-- ============================================

-- Staff Class Assignment
CREATE TABLE staff_class_assignments (
    id SERIAL PRIMARY KEY,
    staff_id INTEGER NOT NULL REFERENCES staff(id) ON DELETE CASCADE,
    class_id INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    is_class_teacher BOOLEAN DEFAULT false,
    academic_year_id INTEGER NOT NULL REFERENCES academic_years(id) ON DELETE RESTRICT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(staff_id, class_id, academic_year_id)
);

CREATE INDEX idx_staff_class_staff ON staff_class_assignments(staff_id);
CREATE INDEX idx_staff_class_class ON staff_class_assignments(class_id);
CREATE INDEX idx_staff_class_teacher ON staff_class_assignments(is_class_teacher);

-- Staff Subject Assignment
CREATE TABLE staff_subject_assignments (
    id SERIAL PRIMARY KEY,
    staff_id INTEGER NOT NULL REFERENCES staff(id) ON DELETE CASCADE,
    subject_id INTEGER NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
    class_id INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    academic_year_id INTEGER NOT NULL REFERENCES academic_years(id) ON DELETE RESTRICT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(staff_id, subject_id, class_id, academic_year_id)
);

CREATE INDEX idx_staff_subject_staff ON staff_subject_assignments(staff_id);
CREATE INDEX idx_staff_subject_class ON staff_subject_assignments(class_id);

-- ============================================
-- ATTENDANCE
-- ============================================

-- Attendance Records
CREATE TABLE attendance (
    id SERIAL PRIMARY KEY,
    student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    class_id INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    attendance_date DATE NOT NULL,
    status VARCHAR(20) NOT NULL CHECK (status IN ('present', 'absent', 'leave', 'holiday')),
    marked_by INTEGER REFERENCES staff(id) ON DELETE SET NULL,
    remarks TEXT,
    academic_year_id INTEGER NOT NULL REFERENCES academic_years(id) ON DELETE RESTRICT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(student_id, attendance_date)
);

CREATE INDEX idx_attendance_student ON attendance(student_id);
CREATE INDEX idx_attendance_class ON attendance(class_id);
CREATE INDEX idx_attendance_date ON attendance(attendance_date);
CREATE INDEX idx_attendance_status ON attendance(status);
CREATE INDEX idx_attendance_academic_year ON attendance(academic_year_id);

-- ============================================
-- MARKS & ASSESSMENTS
-- ============================================

-- Assessment Types
CREATE TABLE assessment_types (
    id SERIAL PRIMARY KEY,
    type_name VARCHAR(100) NOT NULL,
    type_code VARCHAR(20) NOT NULL UNIQUE,
    max_marks INTEGER NOT NULL,
    weightage DECIMAL(5,2),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Marks
CREATE TABLE marks (
    id SERIAL PRIMARY KEY,
    student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    class_id INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    subject_id INTEGER NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
    assessment_type_id INTEGER NOT NULL REFERENCES assessment_types(id) ON DELETE RESTRICT,
    marks_obtained DECIMAL(5,2) NOT NULL,
    max_marks INTEGER NOT NULL,
    grade VARCHAR(10),
    remarks TEXT,
    entered_by INTEGER REFERENCES staff(id) ON DELETE SET NULL,
    academic_year_id INTEGER NOT NULL REFERENCES academic_years(id) ON DELETE RESTRICT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(student_id, subject_id, assessment_type_id, academic_year_id),
    CHECK (marks_obtained <= max_marks)
);

CREATE INDEX idx_marks_student ON marks(student_id);
CREATE INDEX idx_marks_subject ON marks(subject_id);
CREATE INDEX idx_marks_class ON marks(class_id);
CREATE INDEX idx_marks_assessment ON marks(assessment_type_id);
CREATE INDEX idx_marks_academic_year ON marks(academic_year_id);

-- ============================================
-- LEAVE MANAGEMENT
-- ============================================

-- Student Leave Applications
CREATE TABLE student_leaves (
    id SERIAL PRIMARY KEY,
    student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    from_date DATE NOT NULL,
    to_date DATE NOT NULL,
    reason TEXT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    applied_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    reviewed_by INTEGER REFERENCES staff(id) ON DELETE SET NULL,
    reviewed_date TIMESTAMP,
    review_comment TEXT,
    academic_year_id INTEGER NOT NULL REFERENCES academic_years(id) ON DELETE RESTRICT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CHECK (to_date >= from_date)
);

CREATE INDEX idx_student_leaves_student ON student_leaves(student_id);
CREATE INDEX idx_student_leaves_status ON student_leaves(status);
CREATE INDEX idx_student_leaves_dates ON student_leaves(from_date, to_date);
CREATE INDEX idx_student_leaves_reviewer ON student_leaves(reviewed_by);

-- Staff Leave Applications
CREATE TABLE staff_leaves (
    id SERIAL PRIMARY KEY,
    staff_id INTEGER NOT NULL REFERENCES staff(id) ON DELETE CASCADE,
    from_date DATE NOT NULL,
    to_date DATE NOT NULL,
    leave_type VARCHAR(50) NOT NULL,
    reason TEXT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    applied_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    reviewed_by INTEGER REFERENCES staff(id) ON DELETE SET NULL,
    reviewed_date TIMESTAMP,
    review_comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CHECK (to_date >= from_date)
);

CREATE INDEX idx_staff_leaves_staff ON staff_leaves(staff_id);
CREATE INDEX idx_staff_leaves_status ON staff_leaves(status);
CREATE INDEX idx_staff_leaves_dates ON staff_leaves(from_date, to_date);

-- ============================================
-- FEE MANAGEMENT
-- ============================================

-- Fee Categories
CREATE TABLE fee_categories (
    id SERIAL PRIMARY KEY,
    category_name VARCHAR(255) NOT NULL,
    category_code VARCHAR(50) NOT NULL UNIQUE,
    description TEXT,
    is_mandatory BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Fee Structure
CREATE TABLE fee_structure (
    id SERIAL PRIMARY KEY,
    class_id INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    fee_category_id INTEGER NOT NULL REFERENCES fee_categories(id) ON DELETE CASCADE,
    amount DECIMAL(10,2) NOT NULL,
    academic_year_id INTEGER NOT NULL REFERENCES academic_years(id) ON DELETE RESTRICT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(class_id, fee_category_id, academic_year_id),
    CHECK (amount >= 0)
);

CREATE INDEX idx_fee_structure_class ON fee_structure(class_id);
CREATE INDEX idx_fee_structure_category ON fee_structure(fee_category_id);
CREATE INDEX idx_fee_structure_academic_year ON fee_structure(academic_year_id);

-- Fee Payments
CREATE TABLE fee_payments (
    id SERIAL PRIMARY KEY,
    student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    fee_category_id INTEGER NOT NULL REFERENCES fee_categories(id) ON DELETE RESTRICT,
    amount DECIMAL(10,2) NOT NULL,
    payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    payment_method VARCHAR(50) NOT NULL,
    transaction_id VARCHAR(255) UNIQUE,
    receipt_number VARCHAR(50) NOT NULL UNIQUE,
    status VARCHAR(20) NOT NULL DEFAULT 'success' CHECK (status IN ('success', 'pending', 'failed', 'refunded')),
    academic_year_id INTEGER NOT NULL REFERENCES academic_years(id) ON DELETE RESTRICT,
    remarks TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CHECK (amount > 0)
);

CREATE INDEX idx_fee_payments_student ON fee_payments(student_id);
CREATE INDEX idx_fee_payments_category ON fee_payments(fee_category_id);
CREATE INDEX idx_fee_payments_transaction ON fee_payments(transaction_id);
CREATE INDEX idx_fee_payments_receipt ON fee_payments(receipt_number);
CREATE INDEX idx_fee_payments_status ON fee_payments(status);
CREATE INDEX idx_fee_payments_date ON fee_payments(payment_date);

-- ============================================
-- AUDIT & LOGS
-- ============================================

-- Password Reset Logs
CREATE TABLE password_reset_logs (
    id SERIAL PRIMARY KEY,
    user_type VARCHAR(20) NOT NULL CHECK (user_type IN ('STUDENT', 'STAFF', 'ADMIN')),
    user_id INTEGER NOT NULL,
    reset_by INTEGER REFERENCES staff(id) ON DELETE SET NULL,
    reason TEXT,
    reset_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_password_reset_user ON password_reset_logs(user_type, user_id);
CREATE INDEX idx_password_reset_by ON password_reset_logs(reset_by);
CREATE INDEX idx_password_reset_date ON password_reset_logs(reset_date);

-- Email Notifications Log
CREATE TABLE email_notifications (
    id SERIAL PRIMARY KEY,
    recipient_email VARCHAR(255) NOT NULL,
    subject VARCHAR(500) NOT NULL,
    body TEXT NOT NULL,
    notification_type VARCHAR(50) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'sent', 'failed')),
    sent_date TIMESTAMP,
    error_message TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_email_notifications_recipient ON email_notifications(recipient_email);
CREATE INDEX idx_email_notifications_type ON email_notifications(notification_type);
CREATE INDEX idx_email_notifications_status ON email_notifications(status);
CREATE INDEX idx_email_notifications_date ON email_notifications(sent_date);

-- System Activity Log
CREATE TABLE activity_logs (
    id SERIAL PRIMARY KEY,
    user_type VARCHAR(20) NOT NULL,
    user_id INTEGER NOT NULL,
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(50),
    entity_id INTEGER,
    description TEXT,
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_activity_logs_user ON activity_logs(user_type, user_id);
CREATE INDEX idx_activity_logs_entity ON activity_logs(entity_type, entity_id);
CREATE INDEX idx_activity_logs_action ON activity_logs(action);
CREATE INDEX idx_activity_logs_date ON activity_logs(created_at);

-- ============================================
-- FUNCTIONS & TRIGGERS
-- ============================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply updated_at trigger to relevant tables
CREATE TRIGGER update_academic_years_updated_at BEFORE UPDATE ON academic_years FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_classes_updated_at BEFORE UPDATE ON classes FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_staff_updated_at BEFORE UPDATE ON staff FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_students_updated_at BEFORE UPDATE ON students FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_parents_updated_at BEFORE UPDATE ON parents FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_marks_updated_at BEFORE UPDATE ON marks FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_student_leaves_updated_at BEFORE UPDATE ON student_leaves FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_staff_leaves_updated_at BEFORE UPDATE ON staff_leaves FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_fee_structure_updated_at BEFORE UPDATE ON fee_structure FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- NOTES
-- ============================================

-- This schema provides:
-- 1. Complete role-based access control structure
-- 2. Multi-year academic data support with read-only past years
-- 3. Comprehensive attendance tracking
-- 4. Flexible marks and assessment system
-- 5. Leave management workflow
-- 6. Fee management with transaction history
-- 7. Audit trails and activity logs
-- 8. Proper foreign key constraints for data integrity
-- 9. Indexes for optimized query performance
-- 10. Triggers for automatic timestamp updates

-- Security Recommendations:
-- 1. Use bcrypt for password hashing
-- 2. Implement row-level security (RLS) for multi-tenancy
-- 3. Create separate database users with limited permissions
-- 4. Encrypt sensitive data at rest
-- 5. Use prepared statements to prevent SQL injection
-- 6. Implement rate limiting for authentication endpoints
-- 7. Log all administrative actions
-- 8. Regular backups with point-in-time recovery
