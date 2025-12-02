# Quick Start Guide - LMS API

This guide will help you get the LMS API up and running in minutes.

## Prerequisites

- Node.js (v14+)
- MongoDB (local or Atlas)
- Postman or similar API testing tool (optional)

## Step 1: Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd LMS

# Install dependencies
npm install
```

## Step 2: Database Setup

### Option A: MongoDB Atlas (Recommended)
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get your connection string
4. Update `Database/connec.js` with your connection string

### Option B: Local MongoDB
```bash
# Start MongoDB locally
mongod

# Update connection string in Database/connec.js
const uri = 'mongodb://localhost:27017/LMS';
```

## Step 3: Start the Server

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

You should see:
```
✅ Database Connected on Atlas
✅ Server is running on port 2000
📍 API Base URL: http://localhost:2000/api
```

## Step 4: Test the API

### Using cURL

**1. Register a User**
```bash
curl -X POST http://localhost:2000/api/user/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "email": "admin@lms.com",
    "password": "admin123",
    "role": "HOD"
  }'
```

**2. Login**
```bash
curl -X POST http://localhost:2000/api/user/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@lms.com",
    "password": "admin123"
  }'
```

Save the token from the response!

**3. Create a Student User**
```bash
curl -X POST http://localhost:2000/api/user/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@student.com",
    "password": "student123",
    "role": "Student"
  }'
```

**4. Create Student Profile**
```bash
curl -X POST http://localhost:2000/api/student/create/<USER_ID> \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <YOUR_TOKEN>" \
  -d '{
    "rollNo": "24-CS-001",
    "department": "Computer Science",
    "semester": 1,
    "section": "A"
  }'
```

### Using Postman

1. **Import Collection**
   - Create a new collection named "LMS API"
   - Set base URL variable: `{{baseUrl}}` = `http://localhost:2000/api`

2. **Set up Authentication**
   - After login, save the token
   - Add to Authorization header: `Bearer <token>`

3. **Test Endpoints**
   - Start with user registration and login
   - Then test other endpoints with proper authentication

## Step 5: Create Sample Data

### Create a Teacher
```bash
# 1. Register teacher user
POST /api/user/register
{
  "username": "prof_smith",
  "email": "smith@teacher.com",
  "password": "teacher123",
  "role": "Teacher"
}

# 2. Create teacher profile (use HOD token)
POST /api/teacher/create/<USER_ID>
{
  "employeeId": "EMP001",
  "department": "Computer Science",
  "courses": ["CS101"]
}
```

### Create a Course
```bash
POST /api/course/create
Authorization: Bearer <HOD_TOKEN>
{
  "courseCode": "CS101",
  "courseName": "Introduction to Programming",
  "department": "Computer Science",
  "semester": 1,
  "credits": 3,
  "description": "Learn programming basics",
  "academicYear": "2024-2025",
  "maxStudents": 60
}
```

### Enroll Student in Course
```bash
POST /api/enrollment/enroll/<STUDENT_ID>/<COURSE_ID>
Authorization: Bearer <HOD_TOKEN>
{
  "academicYear": "2024-2025",
  "semester": 1
}
```

### Create an Assignment
```bash
POST /api/assignment/create/<TEACHER_ID>
Authorization: Bearer <TEACHER_TOKEN>
{
  "title": "Assignment 1: Variables and Data Types",
  "description": "Complete exercises on variables",
  "course": "<COURSE_ID>",
  "dueDate": "2024-12-31",
  "totalMarks": 100,
  "assignmentType": "Assignment",
  "instructions": "Submit your code files"
}
```

### Submit Assignment
```bash
POST /api/submission/submit/<ASSIGNMENT_ID>/<STUDENT_ID>
Authorization: Bearer <STUDENT_TOKEN>
{
  "content": "Here is my assignment solution..."
}
```

### Mark Attendance
```bash
POST /api/attendance/mark
Authorization: Bearer <TEACHER_TOKEN>
{
  "course": "<COURSE_ID>",
  "teacher": "<TEACHER_ID>",
  "date": "2024-01-15",
  "classType": "Lecture",
  "duration": 60,
  "topic": "Introduction to Programming",
  "students": [
    {
      "student": "<STUDENT_ID>",
      "status": "Present"
    }
  ]
}
```

## Common Issues & Solutions

### Issue: Database Connection Failed
**Solution:** 
- Check your MongoDB connection string
- Ensure MongoDB is running
- Check network connectivity for Atlas

### Issue: Authentication Error
**Solution:**
- Ensure you're including the JWT token in Authorization header
- Format: `Authorization: Bearer <token>`
- Token might be expired, login again

### Issue: Validation Error
**Solution:**
- Check required fields in request body
- Ensure data types are correct
- Review API documentation for endpoint requirements

### Issue: Role Permission Denied
**Solution:**
- Ensure user has correct role for the operation
- HOD can do most operations
- Teachers can manage courses and assignments
- Students can submit assignments and view data

## User Roles & Permissions

| Role | Permissions |
|------|-------------|
| **Student** | View courses, submit assignments, view grades, view attendance |
| **Teacher** | Create assignments, mark attendance, grade submissions, manage courses |
| **Coordinator** | Manage teachers, manage courses in department, approve leaves |
| **HOD** | Full access to department operations, manage all users |

## Next Steps

1. ✅ Explore the [API Documentation](./API_DOCUMENTATION.md)
2. ✅ Review the [Enhanced ERD](./ERD_ENHANCED.md)
3. ✅ Check [TODO.md](./TODO.md) for upcoming features
4. ✅ Set up environment variables (see `.env.example`)
5. ✅ Test all endpoints with your use cases

## Useful Commands

```bash
# Start development server
npm run dev

# Start production server
npm start

# Check for errors
npm test

# View logs
tail -f logs/app.log
```

## API Endpoints Summary

| Category | Endpoints | Count |
|----------|-----------|-------|
| Authentication | `/api/user/*` | 5 |
| Students | `/api/student/*` | 5 |
| Teachers | `/api/teacher/*` | 9 |
| Courses | `/api/course/*` | 8 |
| Assignments | `/api/assignment/*` | 9 |
| Submissions | `/api/submission/*` | 7 |
| Attendance | `/api/attendance/*` | 8 |
| Enrollments | `/api/enrollment/*` | 8 |

**Total: 59 API Endpoints**

## Support

- 📧 Email: support@lms.com
- 📚 Documentation: [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)
- 🐛 Issues: GitHub Issues
- 💬 Discussions: GitHub Discussions

## Tips for Development

1. **Use Environment Variables**: Create a `.env` file from `.env.example`
2. **Test with Postman**: Create a collection for easier testing
3. **Check Logs**: Monitor console for errors and debugging info
4. **Use MongoDB Compass**: Visualize your database
5. **Enable CORS**: Already configured for cross-origin requests

---

Happy Coding! 🚀
