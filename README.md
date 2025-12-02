# Learning Management System (LMS) API

A comprehensive RESTful API for a Learning Management System built with Node.js, Express, and MongoDB.

## 🚀 Features

### Core Functionality
- ✅ **User Authentication** - Register, login, password reset
- ✅ **Role-Based Access Control** - Student, Teacher, Coordinator, HOD
- ✅ **Student Management** - Complete CRUD operations
- ✅ **Teacher Management** - Profile and course management
- ✅ **Course Management** - Create, assign, and manage courses
- ✅ **Assignment System** - Create, submit, and grade assignments
- ✅ **Attendance Tracking** - Mark and monitor attendance
- ✅ **Enrollment System** - Course registration and management
- ✅ **Submission System** - Assignment submission and grading

### Advanced Features
- 📊 **Attendance Statistics** - Track student attendance percentages
- 📝 **Grade Management** - Internal, external, and final grades
- 🔐 **JWT Authentication** - Secure token-based authentication
- ✅ **Input Validation** - Comprehensive request validation
- 🎯 **Role-Based Permissions** - Fine-grained access control

### Coming Soon
- 📢 Announcements
- 📚 Course Materials
- 📅 Timetable Management
- 🏥 Leave Management
- 📈 Analytics Dashboard
- 🔔 Notifications

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

## 🛠️ Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd LMS
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure Database**
   
   Update the MongoDB connection string in `Database/connec.js`:
```javascript
const uri = 'your_mongodb_connection_string';
```

4. **Start the server**
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:2000`

## 📁 Project Structure

```
LMS/
├── Auth/
│   └── IsAuthenticate.js          # Authentication utilities
├── Controller/
│   ├── UserController.js          # User authentication
│   ├── studentController.js       # Student operations
│   ├── teacherController.js       # Teacher operations
│   ├── courseController.js        # Course management
│   ├── assignmentController.js    # Assignment operations
│   ├── submissionController.js    # Submission handling
│   ├── attendanceController.js    # Attendance tracking
│   └── enrollmentController.js    # Enrollment management
├── Database/
│   └── connec.js                  # MongoDB connection
├── Middleware/
│   ├── authMiddleware.js          # Authentication & authorization
│   └── validationMiddleware.js    # Input validation
├── Model/
│   ├── userModel.js               # User schema
│   ├── studentModel.js            # Student schema
│   ├── teacherModel.js            # Teacher schema
│   ├── courseModel.js             # Course schema
│   ├── assignmentModel.js         # Assignment schema
│   ├── submissionModel.js         # Submission schema
│   ├── attendanceModel.js         # Attendance schema
│   ├── enrollmentModel.js         # Enrollment schema
│   ├── gradeModel.js              # Grade schema
│   ├── announcementModel.js       # Announcement schema
│   ├── materialModel.js           # Material schema
│   ├── timetableModel.js          # Timetable schema
│   ├── leaveModel.js              # Leave schema
│   ├── coodinatorModel.js         # Coordinator schema
│   └── dean/
│       └── hodModel.js            # HOD schema
├── routes/
│   └── index.js                   # API routes
├── Utils/
│   ├── messageHandler.js          # Response handler
│   └── nodemailer.js              # Email service
├── index.js                       # Application entry point
├── package.json                   # Dependencies
├── API_DOCUMENTATION.md           # Complete API docs
├── TODO.md                        # Development progress
└── README.md                      # This file
```

## 🔑 API Endpoints

### Base URL
```
http://localhost:2000/api
```

### Authentication
```
POST   /api/user/register          # Register new user
POST   /api/user/login             # Login user
POST   /api/user/forgot            # Forgot password
POST   /api/user/password/reset/:userId  # Reset password
DELETE /api/user/delete/:userId    # Delete user
```

### Students
```
POST   /api/student/create/:id     # Create student profile
GET    /api/student/getall         # Get all students
GET    /api/student/get/byid/:id   # Get student by ID
PUT    /api/student/update/:id     # Update student
DELETE /api/student/delete/:id     # Delete student
```

### Teachers
```
POST   /api/teacher/create/:id     # Create teacher profile
GET    /api/teacher/getall         # Get all teachers
GET    /api/teacher/get/byid/:id   # Get teacher by ID
GET    /api/teacher/get/byuserid/:userId  # Get by user ID
GET    /api/teacher/department/:department # Get by department
PUT    /api/teacher/update/:id     # Update teacher
DELETE /api/teacher/delete/:id     # Delete teacher
```

### Courses
```
POST   /api/course/create          # Create course
GET    /api/course/getall          # Get all courses
GET    /api/course/get/byid/:id    # Get course by ID
GET    /api/course/department/:department  # Get by department
GET    /api/course/teacher/:teacherId      # Get by teacher
PUT    /api/course/update/:id      # Update course
DELETE /api/course/delete/:id      # Delete course
POST   /api/course/:id/assign-teacher      # Assign teacher
```

### Assignments
```
POST   /api/assignment/create/:teacherId   # Create assignment
GET    /api/assignment/getall              # Get all assignments
GET    /api/assignment/get/byid/:id        # Get by ID
GET    /api/assignment/course/:courseId    # Get by course
GET    /api/assignment/teacher/:teacherId  # Get by teacher
GET    /api/assignment/:id/submissions     # Get submissions
PUT    /api/assignment/update/:id          # Update assignment
DELETE /api/assignment/delete/:id          # Delete assignment
PATCH  /api/assignment/:id/toggle-publish  # Publish/unpublish
```

### Submissions
```
POST   /api/submission/submit/:assignmentId/:studentId  # Submit
GET    /api/submission/get/byid/:id        # Get by ID
GET    /api/submission/student/:studentId  # Get by student
GET    /api/submission/pending/:teacherId  # Get pending
PUT    /api/submission/update/:id          # Update submission
POST   /api/submission/grade/:id           # Grade submission
DELETE /api/submission/delete/:id          # Delete submission
```

### Attendance
```
POST   /api/attendance/mark                # Mark attendance
GET    /api/attendance/get/byid/:id        # Get by ID
GET    /api/attendance/course/:courseId    # Get by course
GET    /api/attendance/student/:studentId  # Get by student
GET    /api/attendance/student/:studentId/stats  # Get statistics
GET    /api/attendance/teacher/:teacherId  # Get by teacher
PUT    /api/attendance/update/:id          # Update attendance
DELETE /api/attendance/delete/:id          # Delete attendance
```

### Enrollments
```
POST   /api/enrollment/enroll/:studentId/:courseId  # Enroll student
GET    /api/enrollment/getall              # Get all enrollments
GET    /api/enrollment/get/byid/:id        # Get by ID
GET    /api/enrollment/student/:studentId  # Get by student
GET    /api/enrollment/course/:courseId    # Get by course
PUT    /api/enrollment/update/:id          # Update enrollment
PATCH  /api/enrollment/drop/:id            # Drop enrollment
DELETE /api/enrollment/delete/:id          # Delete enrollment
```

For detailed API documentation, see [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)

## 🔐 Authentication & Authorization

### User Roles
- **Student** - Can view courses, submit assignments, view grades
- **Teacher** - Can manage courses, assignments, attendance, grade submissions
- **Coordinator** - Can manage teachers, students, courses in department
- **HOD** - Full access to department operations

### Protected Routes
Most routes require authentication. Include JWT token in header:
```
Authorization: Bearer <your_jwt_token>
```

## 📊 Database Schema

### User
- username, email, password (hashed)
- role (Student/Teacher/Coordinator/HOD)

### Student
- References User
- rollNo, department, semester, section
- attendance, marks, assignments arrays

### Teacher
- References User
- employeeId, department
- courses, assignmentsCreated arrays

### Course
- courseCode, courseName, department
- semester, credits, description, syllabus
- prerequisites, teacher, coordinator
- enrolledStudents, maxStudents

### Assignment
- title, description, course, teacher
- dueDate, totalMarks, assignmentType
- instructions, attachments
- isPublished, allowLateSubmission

### Submission
- assignment, student
- content, attachments
- status, marksObtained, feedback
- gradedBy, gradedAt

### Attendance
- course, teacher, date
- classType, duration, topic
- students array with status

### Enrollment
- student, course
- academicYear, semester, status
- grade, gradePoints
- internalMarks, externalMarks, totalMarks
- attendancePercentage

## 🧪 Testing

### Using Postman
1. Import the API endpoints
2. Set base URL: `http://localhost:2000/api`
3. Register a user
4. Login to get JWT token
5. Add token to Authorization header for protected routes

### Example Request
```bash
# Register
curl -X POST http://localhost:2000/api/user/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "Student"
  }'

# Login
curl -X POST http://localhost:2000/api/user/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

## 🔧 Configuration

### Environment Variables (Recommended)
Create a `.env` file:
```env
PORT=2000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password
NODE_ENV=development
```

### Email Configuration
Update `Utils/nodemailer.js` with your email credentials for password reset functionality.

## 📝 Development Progress

See [TODO.md](./TODO.md) for current development status and upcoming features.

**Current Status:** Phase 3 - 70% Complete

✅ Completed:
- User authentication system
- Student, Teacher, Course management
- Assignment and submission system
- Attendance tracking
- Enrollment system
- Authentication & authorization middleware

🔄 In Progress:
- Coordinator & HOD controllers
- Announcement system
- Material management
- Timetable management
- Leave management
- Analytics dashboard

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 👥 Authors

- Your Name - Initial work

## 🙏 Acknowledgments

- Express.js for the web framework
- MongoDB for the database
- JWT for authentication
- Bcrypt for password hashing
- Nodemailer for email functionality

## 📞 Support

For support, email your-email@example.com or open an issue in the repository.

## 🔮 Future Enhancements

- [ ] File upload for assignments and materials
- [ ] Real-time notifications using WebSockets
- [ ] Advanced analytics and reporting
- [ ] Mobile app integration
- [ ] Video conferencing integration
- [ ] Discussion forums
- [ ] Quiz system with auto-grading
- [ ] Certificate generation
- [ ] Payment integration for fees
- [ ] Multi-language support

---

**Note:** This is an active development project. Features and APIs may change.
