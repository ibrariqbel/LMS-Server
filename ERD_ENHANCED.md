# Enhanced LMS System - Entity Relationship Diagram

## Overview
This document describes the enhanced ERD for the Learning Management System with all the additional features implemented.

---

## Core Entities

### 1. User (Base Entity)
**Attributes:**
- userId: ObjectId (Primary Key)
- username: String
- email: String (Unique)
- password: String (Hashed)
- role: Enum ['Student', 'Teacher', 'Coordinator', 'HOD']
- createdAt: Date

**Relationships:**
- 1:1 with Student, Teacher, Coordinator, or HOD (based on role)

---

### 2. Student
**Attributes:**
- studentId: ObjectId (Primary Key)
- user: ObjectId (Foreign Key → User)
- rollNo: String (Unique)
- department: String
- semester: Number (1-8)
- section: String
- attendance: Array
- marks: Array
- assignments: Array

**Relationships:**
- 1:1 with User
- M:N with Course (through Enrollment)
- 1:M with Submission
- M:N with Attendance (as attendee)
- 1:M with Leave (as applicant)

---

### 3. Teacher
**Attributes:**
- teacherId: ObjectId (Primary Key)
- userId: ObjectId (Foreign Key → User)
- employeeId: String (Unique)
- department: String
- courses: Array[String] (course codes)
- assignmentsCreated: Array

**Relationships:**
- 1:1 with User
- 1:M with Course (teaches)
- 1:M with Assignment (creates)
- 1:M with Attendance (marks)
- M:1 with Coordinator (managed by)

---

### 4. Coordinator
**Attributes:**
- coordinatorId: ObjectId (Primary Key)
- userId: ObjectId (Foreign Key → User)
- department: String
- managedTeachers: Array[ObjectId] (→ Teacher)
- managedCourses: Array[String] (course codes)

**Relationships:**
- 1:1 with User
- 1:M with Teacher (manages)
- 1:M with Course (oversees)
- M:1 with HOD (reports to)

---

### 5. HOD/Dean
**Attributes:**
- hodId: ObjectId (Primary Key)
- userId: ObjectId (Foreign Key → User)
- department: String
- managedCoordinators: Array[ObjectId] (→ Coordinator)
- managedCourses: Array[String] (all department courses)

**Relationships:**
- 1:1 with User
- 1:M with Coordinator (manages)
- 1:M with Course (oversees department)

---

## Academic Entities

### 6. Course
**Attributes:**
- courseId: ObjectId (Primary Key)
- courseCode: String (Unique)
- courseName: String
- department: String
- semester: Number (1-8)
- credits: Number (1-6)
- description: String
- syllabus: String
- prerequisites: Array[ObjectId] (→ Course)
- teacher: ObjectId (→ Teacher)
- coordinator: ObjectId (→ Coordinator)
- maxStudents: Number (default: 60)
- enrolledStudents: Array[ObjectId] (→ Student)
- isActive: Boolean
- academicYear: String

**Relationships:**
- M:1 with Teacher (taught by)
- M:1 with Coordinator (coordinated by)
- M:N with Student (through Enrollment)
- 1:M with Assignment
- 1:M with Attendance
- 1:M with Material
- M:M with Course (prerequisites)

---

### 7. Assignment
**Attributes:**
- assignmentId: ObjectId (Primary Key)
- title: String
- description: String
- course: ObjectId (→ Course)
- teacher: ObjectId (→ Teacher)
- dueDate: Date
- totalMarks: Number
- assignmentType: Enum ['Quiz', 'Assignment', 'Project', 'Lab', 'Presentation']
- instructions: String
- attachments: Array
- isPublished: Boolean
- allowLateSubmission: Boolean
- lateSubmissionPenalty: Number

**Relationships:**
- M:1 with Course
- M:1 with Teacher (created by)
- 1:M with Submission

---

### 8. Submission
**Attributes:**
- submissionId: ObjectId (Primary Key)
- assignment: ObjectId (→ Assignment)
- student: ObjectId (→ Student)
- submittedAt: Date
- content: String
- attachments: Array
- status: Enum ['Submitted', 'Late', 'Graded', 'Resubmit']
- marksObtained: Number
- feedback: String
- gradedBy: ObjectId (→ Teacher)
- gradedAt: Date
- isLateSubmission: Boolean

**Relationships:**
- M:1 with Assignment
- M:1 with Student
- M:1 with Teacher (graded by)

**Constraints:**
- Unique compound index: (assignment, student)

---

### 9. Attendance
**Attributes:**
- attendanceId: ObjectId (Primary Key)
- course: ObjectId (→ Course)
- teacher: ObjectId (→ Teacher)
- date: Date
- classType: Enum ['Lecture', 'Lab', 'Tutorial', 'Practical']
- duration: Number (minutes)
- topic: String
- students: Array[{
  - student: ObjectId (→ Student)
  - status: Enum ['Present', 'Absent', 'Late', 'Excused']
  - remarks: String
}]
- markedAt: Date

**Relationships:**
- M:1 with Course
- M:1 with Teacher (marked by)
- M:N with Student (attendance records)

**Constraints:**
- Unique compound index: (course, date)

---

### 10. Enrollment
**Attributes:**
- enrollmentId: ObjectId (Primary Key)
- student: ObjectId (→ Student)
- course: ObjectId (→ Course)
- enrolledAt: Date
- status: Enum ['Active', 'Dropped', 'Completed', 'Failed']
- academicYear: String
- semester: Number
- grade: Enum ['A+', 'A', 'B+', 'B', 'C+', 'C', 'D', 'F', 'I', 'W']
- gradePoints: Number (0-4)
- internalMarks: Number
- externalMarks: Number
- totalMarks: Number
- attendancePercentage: Number
- droppedAt: Date
- completedAt: Date

**Relationships:**
- M:1 with Student
- M:1 with Course
- 1:1 with Grade

**Constraints:**
- Unique compound index: (student, course)

---

### 11. Grade
**Attributes:**
- gradeId: ObjectId (Primary Key)
- student: ObjectId (→ Student)
- course: ObjectId (→ Course)
- enrollment: ObjectId (→ Enrollment)
- academicYear: String
- semester: Number
- assessments: Array[{
  - type: Enum ['Quiz', 'Assignment', 'Midterm', 'Final', 'Project', 'Lab', 'Presentation']
  - name: String
  - maxMarks: Number
  - marksObtained: Number
  - weightage: Number
  - date: Date
  - remarks: String
}]
- internalMarks: { total, obtained, percentage }
- externalMarks: { total, obtained, percentage }
- totalMarks: { total, obtained, percentage }
- letterGrade: Enum ['A+', 'A', 'B+', 'B', 'C+', 'C', 'D', 'F', 'I', 'W']
- gradePoints: Number (0-4)
- status: Enum ['In Progress', 'Completed', 'Failed']
- remarks: String
- gradedBy: ObjectId (→ Teacher)
- gradedAt: Date

**Relationships:**
- M:1 with Student
- M:1 with Course
- 1:1 with Enrollment
- M:1 with Teacher (graded by)

**Constraints:**
- Unique compound index: (student, course)

---

## Communication & Resources

### 12. Announcement
**Attributes:**
- announcementId: ObjectId (Primary Key)
- title: String
- content: String
- author: ObjectId (→ User)
- authorRole: Enum ['Teacher', 'Coordinator', 'HOD']
- targetAudience: Enum ['All', 'Department', 'Course', 'Semester', 'Students', 'Teachers']
- department: String
- course: ObjectId (→ Course)
- semester: Number
- priority: Enum ['Low', 'Medium', 'High', 'Urgent']
- attachments: Array
- isActive: Boolean
- expiresAt: Date
- readBy: Array[{ user, readAt }]

**Relationships:**
- M:1 with User (created by)
- M:1 with Course (optional, if course-specific)

---

### 13. Material
**Attributes:**
- materialId: ObjectId (Primary Key)
- title: String
- description: String
- course: ObjectId (→ Course)
- uploadedBy: ObjectId (→ Teacher)
- materialType: Enum ['Lecture Notes', 'Slides', 'Video', 'Assignment', 'Reference Book', 'Lab Manual', 'Other']
- fileUrl: String
- fileName: String
- fileSize: Number
- mimeType: String
- topic: String
- week: Number
- isPublished: Boolean
- downloadCount: Number
- viewCount: Number

**Relationships:**
- M:1 with Course
- M:1 with Teacher (uploaded by)

---

### 14. Timetable
**Attributes:**
- timetableId: ObjectId (Primary Key)
- department: String
- semester: Number (1-8)
- section: String
- academicYear: String
- schedule: Array[{
  - day: Enum ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  - slots: Array[{
    - startTime: String
    - endTime: String
    - course: ObjectId (→ Course)
    - teacher: ObjectId (→ Teacher)
    - room: String
    - classType: Enum ['Lecture', 'Lab', 'Tutorial', 'Practical']
  }]
}]
- isActive: Boolean
- createdBy: ObjectId (→ User)

**Relationships:**
- M:M with Course (scheduled courses)
- M:M with Teacher (scheduled teachers)

**Constraints:**
- Unique compound index: (department, semester, section, academicYear)

---

### 15. Leave
**Attributes:**
- leaveId: ObjectId (Primary Key)
- applicant: ObjectId (→ User)
- applicantRole: Enum ['Student', 'Teacher']
- leaveType: Enum ['Sick Leave', 'Casual Leave', 'Medical Leave', 'Emergency Leave', 'Other']
- startDate: Date
- endDate: Date
- numberOfDays: Number
- reason: String
- attachments: Array
- status: Enum ['Pending', 'Approved', 'Rejected', 'Cancelled']
- reviewedBy: ObjectId (→ User)
- reviewerRole: Enum ['Teacher', 'Coordinator', 'HOD']
- reviewedAt: Date
- reviewComments: String
- appliedAt: Date

**Relationships:**
- M:1 with User (applicant)
- M:1 with User (reviewer)

---

## Key Improvements from Original ERD

### 1. **Complete Assignment System**
- Added Submission entity with grading
- Support for multiple assignment types
- Late submission handling
- Attachment support

### 2. **Comprehensive Attendance**
- Detailed attendance records per class
- Multiple status types (Present, Absent, Late, Excused)
- Class type tracking
- Attendance statistics

### 3. **Enrollment Management**
- Proper course registration
- Status tracking (Active, Dropped, Completed)
- Grade integration
- Attendance percentage tracking

### 4. **Grade Management**
- Detailed assessment tracking
- Internal and external marks
- Letter grades and grade points
- Multiple assessment types

### 5. **Communication System**
- Announcements with targeting
- Priority levels
- Read tracking
- Expiration dates

### 6. **Resource Management**
- Course materials
- File metadata
- Download/view tracking
- Material types

### 7. **Scheduling**
- Complete timetable system
- Multiple time slots
- Room allocation
- Class type specification

### 8. **Leave Management**
- Leave application system
- Approval workflow
- Multiple leave types
- Document attachments

---

## Database Indexes

### Performance Optimization
```javascript
// User
{ email: 1 } - unique

// Student
{ user: 1 } - unique
{ rollNo: 1 } - unique

// Teacher
{ userId: 1 } - unique
{ employeeId: 1 } - unique

// Course
{ courseCode: 1 } - unique
{ department: 1, semester: 1 }

// Assignment
{ course: 1, dueDate: 1 }
{ teacher: 1 }

// Submission
{ assignment: 1, student: 1 } - unique compound

// Attendance
{ course: 1, date: 1 } - unique compound
{ teacher: 1, date: 1 }
{ 'students.student': 1 }

// Enrollment
{ student: 1, course: 1 } - unique compound
{ student: 1, status: 1 }

// Grade
{ student: 1, course: 1 } - unique compound
```

---

## Cardinality Summary

| Relationship | Type | Description |
|-------------|------|-------------|
| User ↔ Student/Teacher/Coordinator/HOD | 1:1 | One user has one role profile |
| Teacher → Course | 1:M | One teacher teaches multiple courses |
| Course ↔ Student | M:N | Many students enroll in many courses |
| Course → Assignment | 1:M | One course has multiple assignments |
| Assignment → Submission | 1:M | One assignment has multiple submissions |
| Student → Submission | 1:M | One student makes multiple submissions |
| Course → Attendance | 1:M | One course has multiple attendance records |
| Teacher → Attendance | 1:M | One teacher marks multiple attendances |
| Student ↔ Enrollment | 1:M | One student has multiple enrollments |
| Course ↔ Enrollment | 1:M | One course has multiple enrollments |
| Enrollment ↔ Grade | 1:1 | One enrollment has one grade record |
| Course → Material | 1:M | One course has multiple materials |
| User → Announcement | 1:M | One user creates multiple announcements |
| User → Leave | 1:M | One user applies for multiple leaves |

---

## Visual ERD

```
                                    ┌─────────┐
                                    │  User   │
                                    └────┬────┘
                                         │
                    ┌────────────────────┼────────────────────┐
                    │                    │                    │
              ┌─────▼─────┐        ┌────▼────┐         ┌────▼────┐
              │  Student  │        │ Teacher │         │   HOD   │
              └─────┬─────┘        └────┬────┘         └────┬────┘
                    │                   │                    │
                    │              ┌────▼────┐               │
                    │              │ Course  │◄──────────────┘
                    │              └────┬────┘
                    │                   │
                    │         ┌─────────┼─────────┐
                    │         │         │         │
              ┌─────▼─────┐   │   ┌─────▼─────┐   │
              │Enrollment │◄──┘   │Assignment │   │
              └─────┬─────┘       └─────┬─────┘   │
                    │                   │         │
              ┌─────▼─────┐       ┌─────▼─────┐   │
              │   Grade   │       │Submission │   │
              └───────────┘       └───────────┘   │
                                                  │
                                            ┌─────▼─────┐
                                            │Attendance │
                                            └───────────┘
```

---

This enhanced ERD provides a complete, production-ready database schema for a comprehensive Learning Management System.
