# 🎓 Smart Attendance System

Face Recognition-based attendance system for schools built with **React + Spring Boot + MySQL**.

---

## 📁 Project Structure

```
smart-attendance/
├── frontend/                  # React application
│   ├── src/
│   │   ├── pages/             # Login, Dashboard, MarkAttendance, Report, Leave
│   │   ├── components/        # Sidebar, UI (Avatar, Badge, Button, etc.)
│   │   └── services/          # Axios API calls + AuthContext
│   └── package.json
├── backend/                   # Spring Boot REST API
│   ├── src/main/java/com/smartattendance/
│   │   ├── controller/        # AuthController, StudentController, AttendanceController, LeaveController, DashboardController
│   │   ├── model/             # User, Student, Attendance, LeaveRequest
│   │   ├── repository/        # JPA repositories
│   │   ├── security/          # JwtUtil, JwtFilter
│   │   ├── config/            # SecurityConfig, DataSeeder
│   │   └── dto/               # Dtos.java (all request/response DTOs)
│   └── pom.xml
└── database/
    └── schema.sql             # MySQL schema + seed data
```

---

## ⚙️ Prerequisites

| Tool           | Version |
|----------------|---------|
| Node.js        | ≥ 18    |
| Java (JDK)     | 17      |
| Maven          | ≥ 3.8   |
| MySQL Server   | ≥ 8.0   |

---

## 🗄️ Step 1 — Database Setup

```bash
mysql -u root -p < database/schema.sql
```

Or run manually:
```sql
CREATE DATABASE smart_attendance;
USE smart_attendance;
-- then paste contents of schema.sql
```

---

## 🔧 Step 2 — Backend Setup

1. Open `backend/src/main/resources/application.properties`
2. Update your MySQL credentials:
   ```properties
   spring.datasource.username=root
   spring.datasource.password=YOUR_PASSWORD
   ```
3. Run the backend:
   ```bash
   cd backend
   mvn spring-boot:run
   ```
   The API will start at **http://localhost:8080**

---

## 💻 Step 3 — Frontend Setup

```bash
cd frontend
npm install
npm start
```

The app will open at **http://localhost:3000**

---

## 🔑 Default Login Credentials

| Role    | Email                  | Password    |
|---------|------------------------|-------------|
| Admin   | admin@school.edu       | admin123    |
| Teacher | teacher@school.edu     | teacher123  |
| Student | student@school.edu     | student123  |

---

## 📡 API Endpoints

### Auth
| Method | Endpoint           | Description          |
|--------|--------------------|----------------------|
| POST   | /api/auth/login    | Login, returns JWT   |
| POST   | /api/auth/register | Register new user    |

### Students
| Method | Endpoint           | Description          |
|--------|--------------------|----------------------|
| GET    | /api/students      | List all students    |
| GET    | /api/students/{id} | Get student by ID    |
| POST   | /api/students      | Create student       |
| PUT    | /api/students/{id} | Update student       |
| DELETE | /api/students/{id} | Deactivate student   |

### Attendance
| Method | Endpoint                    | Description              |
|--------|-----------------------------|--------------------------|
| GET    | /api/attendance?date=...    | Get attendance by date   |
| POST   | /api/attendance/mark        | Bulk mark attendance     |
| POST   | /api/attendance/face        | Mark via face scan       |
| GET    | /api/attendance/student/{id}| Student attendance       |
| GET    | /api/attendance/report      | Monthly report           |

### Leave
| Method | Endpoint               | Description           |
|--------|------------------------|-----------------------|
| GET    | /api/leave             | All leave requests    |
| POST   | /api/leave/apply       | Apply for leave       |
| PUT    | /api/leave/{id}/status | Approve/Reject leave  |
| GET    | /api/leave/student/{id}| Student's leaves      |

### Dashboard
| Method | Endpoint               | Description           |
|--------|------------------------|-----------------------|
| GET    | /api/dashboard/stats   | Today's stats         |
| GET    | /api/dashboard/weekly  | Weekly overview       |

---

## 🤖 Face Recognition Integration

The face recognition module should be implemented as a **Python microservice** (using OpenCV + DeepFace or face_recognition library).

**Recommended flow:**
1. Python service captures webcam frame
2. Detects face → compares with stored encodings in DB
3. Calls `POST /api/attendance/face` with matched `studentId`

**Python libraries:**
```bash
pip install face-recognition opencv-python deepface
```

---

## 🛡️ Security Notes

- JWT tokens expire after 24 hours (configurable in `application.properties`)
- Passwords are hashed with BCrypt
- Role-based access: Admin > Teacher > Student
- CORS is configured for `http://localhost:3000`

---

## 📦 Build for Production

**Frontend:**
```bash
cd frontend && npm run build
```

**Backend:**
```bash
cd backend && mvn clean package
java -jar target/smart-attendance-backend-1.0.0.jar
```
