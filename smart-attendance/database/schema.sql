-- ============================================================
--  Smart Attendance System - MySQL Database Schema
--  Database: smart_attendance
-- ============================================================

CREATE DATABASE IF NOT EXISTS smart_attendance
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE smart_attendance;

-- ── users ─────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
  id         BIGINT       NOT NULL AUTO_INCREMENT,
  name       VARCHAR(100) NOT NULL,
  email      VARCHAR(150) NOT NULL UNIQUE,
  password   VARCHAR(255) NOT NULL,
  role       ENUM('ADMIN','TEACHER','STUDENT') NOT NULL DEFAULT 'STUDENT',
  created_at DATETIME     DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  INDEX idx_users_email (email)
);

-- ── students ──────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS students (
  id            BIGINT       NOT NULL AUTO_INCREMENT,
  roll_no       VARCHAR(20)  NOT NULL UNIQUE,
  name          VARCHAR(100) NOT NULL,
  email         VARCHAR(150),
  phone         VARCHAR(15),
  department    VARCHAR(80),
  class_name    VARCHAR(50),
  year          TINYINT,
  gender        ENUM('Male','Female','Other'),
  date_of_birth DATE,
  photo_url     VARCHAR(300),
  face_encoding TEXT,
  is_active     TINYINT(1)   NOT NULL DEFAULT 1,
  user_id       BIGINT,
  PRIMARY KEY (id),
  UNIQUE INDEX idx_students_roll (roll_no),
  INDEX idx_students_dept (department),
  CONSTRAINT fk_students_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- ── attendance ────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS attendance (
  id         BIGINT   NOT NULL AUTO_INCREMENT,
  student_id BIGINT   NOT NULL,
  date       DATE     NOT NULL,
  status     ENUM('PRESENT','ABSENT','LATE','LEAVE') NOT NULL,
  marked_at  TIME,
  marked_by  VARCHAR(150),
  method     ENUM('FACE','MANUAL','QR') DEFAULT 'MANUAL',
  class_name VARCHAR(50),
  PRIMARY KEY (id),
  UNIQUE INDEX idx_att_student_date (student_id, date),
  INDEX idx_att_date (date),
  INDEX idx_att_status (status),
  CONSTRAINT fk_att_student FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

-- ── leave_requests ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS leave_requests (
  id          BIGINT       NOT NULL AUTO_INCREMENT,
  student_id  BIGINT       NOT NULL,
  from_date   DATE         NOT NULL,
  to_date     DATE         NOT NULL,
  reason      VARCHAR(500) NOT NULL,
  days        INT          NOT NULL DEFAULT 1,
  status      ENUM('PENDING','APPROVED','REJECTED') NOT NULL DEFAULT 'PENDING',
  applied_at  DATETIME     DEFAULT CURRENT_TIMESTAMP,
  reviewed_by VARCHAR(150),
  reviewed_at DATETIME,
  remarks     VARCHAR(300),
  PRIMARY KEY (id),
  INDEX idx_leave_student (student_id),
  INDEX idx_leave_status (status),
  CONSTRAINT fk_leave_student FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

-- ── Sample seed data ──────────────────────────────────────────────────────────
-- Default admin (password = admin123 bcrypt)
INSERT IGNORE INTO users (name, email, password, role) VALUES
('Admin User',   'admin@school.edu',   '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lh7S', 'ADMIN'),
('Teacher Demo', 'teacher@school.edu', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lh7S', 'TEACHER');

INSERT IGNORE INTO students (roll_no, name, email, department, class_name, year) VALUES
('CS001', 'Aarav Sharma',  'aarav@college.edu',  'Computer Science', 'CS-A', 2),
('CS002', 'Priya Mehta',   'priya@college.edu',  'Computer Science', 'CS-A', 2),
('CS003', 'Ravi Kumar',    'ravi@college.edu',   'Computer Science', 'CS-A', 2),
('CS004', 'Sneha Patel',   'sneha@college.edu',  'Computer Science', 'CS-A', 2),
('CS005', 'Arjun Nair',    'arjun@college.edu',  'Computer Science', 'CS-A', 2),
('CS006', 'Divya Rao',     'divya@college.edu',  'Computer Science', 'CS-A', 2);
