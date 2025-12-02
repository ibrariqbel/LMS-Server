# LMS API Documentation

## Base URL
```
http://localhost:2000/api
```

## Authentication
Most endpoints require authentication. Include the JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## Table of Contents
1. [User Authentication](#user-authentication)
2. [Student Management](#student-management)
3. [Teacher Management](#teacher-management)
4. [Course Management](#course-management)
5. [Assignment Management](#assignment-management)
6. [Submission Management](#submission-management)
7. [Attendance Management](#attendance-management)
8. [Enrollment Management](#enrollment-management)

---

## User Authentication

### Register User
**POST** `/user/register`

**Body:**
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "Student"
}
```

**Roles:** `Student`, `Teacher`, `Coordinator`, `HOD`

**Response:**
```json
{
  "message": "User created successfully",
  "payload": {
    "_id": "user_id",
    "username": "john_doe",
    "email": "john@example.com",
    "role": "Student"
  }
}
```

### Login
**POST** `/user/login`

**Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "LoggedIn Successfully",
  "payload": {
    "token": "jwt_token_here",
    "user": {
      "_id": "user_id",
      "username": "john_doe",
      "email": "john@example.com",
      "role": "Student"
    }
  }
}
```

### Forgot Password
**POST** `/user/forgot`

**Body:**
```json
{
  "email": "john@example.com"
}
```

### Reset Password
**POST** `/user/password/reset/:userId`

**Body:**
```json
{
  "newPass": "newpassword123",
  "confirmPass": "newpassword123"
}
```

### Delete User
**DELETE** `/user/delete/:userId`
🔒 **Requires Authentication**

**Body:**
```json
{
  "password": "current_password"
}
```

---

## Student Management

### Create Student Profile
**POST** `/student/create/:id`
🔒 **Requires:** Coordinator or HOD role

**Body:**
```json
{
  "rollNo": "23-CS-001",
  "department": "Computer Science",
  "semester": 1,
  "section": "A"
}
```

### Get All Students
**GET** `/student/getall`
🔒 **Requires:** Teacher, Coordinator, or HOD role

**Query Parameters:**
- None

### Get Student by ID
**GET** `/student/get/byid/:id`
🔒 **Requires Authentication**

### Update Student
**PUT** `/student/update/:id`
🔒 **Requires:** Coordinator or HOD role

**Body:**
```json
{
  "rollNo": "23-CS-001",
  "department": "Computer Science",
  "semester": 2,
  "section": "B"
}
```

### Delete Student
**DELETE** `/student/delete/:id`
🔒 **Requires:** Coordinator or HOD role

---

## Teacher Management

### Create Teacher Profile
**POST** `/teacher/create/:id`
🔒 **Requires:** Coordinator or HOD role

**Body:**
```json
{
  "employeeId": "EMP001",
  "department": "Computer Science",
  "courses": ["CS101", "CS102"]
}
```

### Get All Teachers
**GET** `/teacher/getall`
🔒 **Requires:** Coordinator or HOD role

**Query Parameters:**
- `department` (optional): Filter by department

### Get Teacher by ID
**GET** `/teacher/get/byid/:id`
🔒 **Requires Authentication**

### Get Teacher by User ID
**GET** `/teacher/get/byuserid/:userId`
🔒 **Requires Authentication**

### Get Teachers by Department
**GET** `/teacher/department/:department`
🔒 **Requires:** Coordinator or HOD role

### Update Teacher
**PUT** `/teacher/update/:id`
🔒 **Requires:** Coordinator or HOD role

**Body:**
```json
{
  "employeeId": "EMP001",
  "department": "Computer Science",
  "courses": ["CS101", "CS102", "CS103"]
}
```

### Delete Teacher
**DELETE** `/teacher/delete/:id`
🔒 **Requires:** HOD role

### Add Course to Teacher
**POST** `/teacher/:id/add-course`
🔒 **Requires:** Coordinator or HOD role

**Body:**
```json
{
  "courseCode": "CS103"
}
```

### Remove Course from Teacher
**POST** `/teacher/:id/remove-course`
🔒 **Requires:** Coordinator or HOD role

**Body:**
```json
{
  "courseCode": "CS103"
}
```

---

## Course Management

### Create Course
**POST** `/course/create`
🔒 **Requires:** Coordinator or HOD role

**Body:**
```json
{
  "courseCode": "CS101",
  "courseName": "Introduction to Programming",
  "department": "Computer Science",
  "semester": 1,
  "credits": 3,
  "description": "Basic programming concepts",
  "syllabus": "Variables, loops, functions...",
  "prerequisites": [],
  "maxStudents": 60,
  "academicYear": "2024-2025"
}
```

### Get All Courses
**GET** `/course/getall`
🔒 **Requires Authentication**

**Query Parameters:**
- `department` (optional)
- `semester` (optional)
- `isActive` (optional): true/false

### Get Course by ID
**GET** `/course/get/byid/:id`
🔒 **Requires Authentication**

### Get Courses by Department
**GET** `/course/department/:department`
🔒 **Requires Authentication**

### Get Courses by Teacher
**GET** `/course/teacher/:teacherId`
🔒 **Requires Authentication**

### Update Course
**PUT** `/course/update/:id`
🔒 **Requires:** Coordinator or HOD role

### Delete Course
**DELETE** `/course/delete/:id`
🔒 **Requires:** HOD role

### Assign Teacher to Course
**POST** `/course/:id/assign-teacher`
🔒 **Requires:** Coordinator or HOD role

**Body:**
```json
{
  "teacherId": "teacher_id_here"
}
```

---

## Assignment Management

### Create Assignment
**POST** `/assignment/create/:teacherId`
🔒 **Requires:** Teacher role

**Body:**
```json
{
  "title": "Assignment 1",
  "description": "Complete the programming exercises",
  "course": "course_id",
  "dueDate": "2024-12-31",
  "totalMarks": 100,
  "assignmentType": "Assignment",
  "instructions": "Submit code files",
  "allowLateSubmission": true,
  "lateSubmissionPenalty": 10
}
```

**Assignment Types:** `Quiz`, `Assignment`, `Project`, `Lab`, `Presentation`

### Get All Assignments
**GET** `/assignment/getall`
🔒 **Requires Authentication**

**Query Parameters:**
- `course` (optional)
- `teacher` (optional)
- `isPublished` (optional): true/false

### Get Assignment by ID
**GET** `/assignment/get/byid/:id`
🔒 **Requires Authentication**

### Get Assignments by Course
**GET** `/assignment/course/:courseId`
🔒 **Requires Authentication**

### Get Assignments by Teacher
**GET** `/assignment/teacher/:teacherId`
🔒 **Requires Authentication**

### Get Assignment Submissions
**GET** `/assignment/:id/submissions`
🔒 **Requires:** Teacher role

### Update Assignment
**PUT** `/assignment/update/:id`
🔒 **Requires:** Teacher role

### Delete Assignment
**DELETE** `/assignment/delete/:id`
🔒 **Requires:** Teacher role

### Toggle Publish Assignment
**PATCH** `/assignment/:id/toggle-publish`
🔒 **Requires:** Teacher role

---

## Submission Management

### Submit Assignment
**POST** `/submission/submit/:assignmentId/:studentId`
🔒 **Requires:** Student role

**Body:**
```json
{
  "content": "Assignment solution text or description"
}
```

### Get Submission by ID
**GET** `/submission/get/byid/:id`
🔒 **Requires Authentication**

### Get Student Submissions
**GET** `/submission/student/:studentId`
🔒 **Requires Authentication**

### Get Pending Submissions (for Teacher)
**GET** `/submission/pending/:teacherId`
🔒 **Requires:** Teacher role

### Update Submission
**PUT** `/submission/update/:id`
🔒 **Requires:** Student role

**Body:**
```json
{
  "content": "Updated assignment solution"
}
```

### Grade Submission
**POST** `/submission/grade/:id`
🔒 **Requires:** Teacher role

**Body:**
```json
{
  "marksObtained": 85,
  "feedback": "Good work! Improve error handling.",
  "teacherId": "teacher_id"
}
```

### Delete Submission
**DELETE** `/submission/delete/:id`
🔒 **Requires Authentication**

---

## Attendance Management

### Mark Attendance
**POST** `/attendance/mark`
🔒 **Requires:** Teacher role

**Body:**
```json
{
  "course": "course_id",
  "teacher": "teacher_id",
  "date": "2024-01-15",
  "classType": "Lecture",
  "duration": 60,
  "topic": "Introduction to Arrays",
  "students": [
    {
      "student": "student_id_1",
      "status": "Present",
      "remarks": ""
    },
    {
      "student": "student_id_2",
      "status": "Absent",
      "remarks": "Sick leave"
    }
  ]
}
```

**Status Options:** `Present`, `Absent`, `Late`, `Excused`
**Class Types:** `Lecture`, `Lab`, `Tutorial`, `Practical`

### Get Attendance by ID
**GET** `/attendance/get/byid/:id`
🔒 **Requires Authentication**

### Get Attendance by Course
**GET** `/attendance/course/:courseId`
🔒 **Requires Authentication**

**Query Parameters:**
- `startDate` (optional): YYYY-MM-DD
- `endDate` (optional): YYYY-MM-DD

### Get Attendance by Student
**GET** `/attendance/student/:studentId`
🔒 **Requires Authentication**

**Query Parameters:**
- `courseId` (optional)

### Get Student Attendance Statistics
**GET** `/attendance/student/:studentId/stats`
🔒 **Requires Authentication**

**Query Parameters:**
- `courseId` (optional)

**Response:**
```json
{
  "message": "Student attendance statistics fetched successfully",
  "payload": [
    {
      "course": {
        "_id": "course_id",
        "courseCode": "CS101",
        "courseName": "Programming"
      },
      "totalClasses": 20,
      "present": 18,
      "absent": 2,
      "late": 0,
      "excused": 0,
      "attendancePercentage": "90.00"
    }
  ]
}
```

### Get Attendance by Teacher
**GET** `/attendance/teacher/:teacherId`
🔒 **Requires:** Teacher role

**Query Parameters:**
- `startDate` (optional)
- `endDate` (optional)

### Update Attendance
**PUT** `/attendance/update/:id`
🔒 **Requires:** Teacher role

### Delete Attendance
**DELETE** `/attendance/delete/:id`
🔒 **Requires:** Teacher role

---

## Enrollment Management

### Enroll Student in Course
**POST** `/enrollment/enroll/:studentId/:courseId`
🔒 **Requires:** Coordinator or HOD role

**Body:**
```json
{
  "academicYear": "2024-2025",
  "semester": 1
}
```

### Get All Enrollments
**GET** `/enrollment/getall`
🔒 **Requires:** Teacher, Coordinator, or HOD role

**Query Parameters:**
- `status` (optional): Active, Dropped, Completed, Failed
- `academicYear` (optional)
- `semester` (optional)

### Get Enrollment by ID
**GET** `/enrollment/get/byid/:id`
🔒 **Requires Authentication**

### Get Student Enrollments
**GET** `/enrollment/student/:studentId`
🔒 **Requires Authentication**

**Query Parameters:**
- `status` (optional)

### Get Course Enrollments
**GET** `/enrollment/course/:courseId`
🔒 **Requires:** Teacher role

**Query Parameters:**
- `status` (optional)

### Update Enrollment
**PUT** `/enrollment/update/:id`
🔒 **Requires:** Teacher role

**Body:**
```json
{
  "status": "Active",
  "grade": "A",
  "gradePoints": 4.0,
  "internalMarks": 40,
  "externalMarks": 55,
  "totalMarks": 95,
  "attendancePercentage": 92.5
}
```

**Status Options:** `Active`, `Dropped`, `Completed`, `Failed`
**Grades:** `A+`, `A`, `B+`, `B`, `C+`, `C`, `D`, `F`, `I`, `W`

### Drop Enrollment
**PATCH** `/enrollment/drop/:id`
🔒 **Requires:** Coordinator or HOD role

### Delete Enrollment
**DELETE** `/enrollment/delete/:id`
🔒 **Requires:** Coordinator or HOD role

---

## Error Responses

All endpoints may return the following error responses:

### 400 Bad Request
```json
{
  "message": "Validation error message"
}
```

### 401 Unauthorized
```json
{
  "message": "Authentication token required"
}
```

### 403 Forbidden
```json
{
  "message": "Access denied. Required role: Teacher"
}
```

### 404 Not Found
```json
{
  "message": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "Server error message"
}
```

---

## Notes

1. All dates should be in ISO 8601 format (YYYY-MM-DD)
2. ObjectIds must be valid MongoDB ObjectIds (24 hex characters)
3. JWT tokens expire after a certain period (configure in environment)
4. File uploads for attachments are not yet implemented
5. Pagination is not yet implemented for list endpoints

---

## Coming Soon

- Announcement Management
- Material Upload/Download
- Timetable Management
- Leave Management
- Grade Management
- Dashboard Analytics
- Notification System
- File Upload Support
- Pagination Support
- Advanced Filtering
