const { Course } = require('../Model/courseModel');
const { Teacher } = require('../Model/teacherModel');
const { Coordinator } = require('../Model/coodinatorModel');
const { messageHandler } = require('../Utils/messageHandler');

// Create a new course
const createCourse = async (req, res) => {
  try {
    const { courseCode, courseName, department, semester, credits, description, syllabus, prerequisites, maxStudents, academicYear } = req.body;

    // Check if course code already exists
    const existingCourse = await Course.findOne({ courseCode });
    if (existingCourse) {
      return messageHandler(res, 400, 'Course with this code already exists');
    }

    const newCourse = await Course.create({
      courseCode,
      courseName,
      department,
      semester,
      credits,
      description,
      syllabus,
      prerequisites,
      maxStudents,
      academicYear
    });

    return messageHandler(res, 201, 'Course created successfully', newCourse);
  } catch (error) {
    return messageHandler(res, 500, `Create Course Error: ${error.message}`);
  }
};

// Get all courses
const getAllCourses = async (req, res) => {
  try {
    const { department, semester, isActive } = req.query;
    
    const filter = {};
    if (department) filter.department = department;
    if (semester) filter.semester = parseInt(semester);
    if (isActive !== undefined) filter.isActive = isActive === 'true';

    const courses = await Course.find(filter)
      .populate('teacher', 'employeeId')
      .populate('coordinator', 'department')
      .populate('prerequisites', 'courseCode courseName')
      .sort({ department: 1, semester: 1 });

    return messageHandler(res, 200, 'Courses fetched successfully', courses);
  } catch (error) {
    return messageHandler(res, 500, `Fetch Courses Error: ${error.message}`);
  }
};

// Get course by ID
const getCourseById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const course = await Course.findById(id)
      .populate('teacher', 'employeeId userId')
      .populate({
        path: 'teacher',
        populate: { path: 'userId', select: 'username email' }
      })
      .populate('coordinator', 'department')
      .populate('prerequisites', 'courseCode courseName')
      .populate('enrolledStudents', 'rollNo');

    if (!course) {
      return messageHandler(res, 404, 'Course not found');
    }

    return messageHandler(res, 200, 'Course fetched successfully', course);
  } catch (error) {
    return messageHandler(res, 500, `Get Course Error: ${error.message}`);
  }
};

// Update course
const updateCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Check if course exists
    const existingCourse = await Course.findById(id);
    if (!existingCourse) {
      return messageHandler(res, 404, 'Course not found');
    }

    // If courseCode is being updated, check if it's already taken
    if (updateData.courseCode && updateData.courseCode !== existingCourse.courseCode) {
      const duplicateCode = await Course.findOne({ courseCode: updateData.courseCode, _id: { $ne: id } });
      if (duplicateCode) {
        return messageHandler(res, 400, 'Course code already exists');
      }
    }

    const updatedCourse = await Course.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    ).populate('teacher coordinator prerequisites');

    return messageHandler(res, 200, 'Course updated successfully', updatedCourse);
  } catch (error) {
    return messageHandler(res, 500, `Update Course Error: ${error.message}`);
  }
};

// Delete course
const deleteCourse = async (req, res) => {
  try {
    const { id } = req.params;

    const course = await Course.findByIdAndDelete(id);
    if (!course) {
      return messageHandler(res, 404, 'Course not found');
    }

    return messageHandler(res, 200, 'Course deleted successfully');
  } catch (error) {
    return messageHandler(res, 500, `Delete Course Error: ${error.message}`);
  }
};

// Assign teacher to course
const assignTeacher = async (req, res) => {
  try {
    const { id } = req.params;
    const { teacherId } = req.body;

    const course = await Course.findById(id);
    if (!course) {
      return messageHandler(res, 404, 'Course not found');
    }

    const teacher = await Teacher.findById(teacherId);
    if (!teacher) {
      return messageHandler(res, 404, 'Teacher not found');
    }

    course.teacher = teacherId;
    await course.save();

    // Add course to teacher's courses
    if (!teacher.courses.includes(course.courseCode)) {
      teacher.courses.push(course.courseCode);
      await teacher.save();
    }

    return messageHandler(res, 200, 'Teacher assigned successfully', course);
  } catch (error) {
    return messageHandler(res, 500, `Assign Teacher Error: ${error.message}`);
  }
};

// Get courses by department
const getCoursesByDepartment = async (req, res) => {
  try {
    const { department } = req.params;
    
    const courses = await Course.find({ department, isActive: true })
      .populate('teacher', 'employeeId')
      .sort({ semester: 1 });

    return messageHandler(res, 200, 'Department courses fetched successfully', courses);
  } catch (error) {
    return messageHandler(res, 500, `Fetch Department Courses Error: ${error.message}`);
  }
};

// Get courses by teacher
const getCoursesByTeacher = async (req, res) => {
  try {
    const { teacherId } = req.params;
    
    const courses = await Course.find({ teacher: teacherId, isActive: true })
      .populate('enrolledStudents', 'rollNo')
      .sort({ semester: 1 });

    return messageHandler(res, 200, 'Teacher courses fetched successfully', courses);
  } catch (error) {
    return messageHandler(res, 500, `Fetch Teacher Courses Error: ${error.message}`);
  }
};

module.exports = {
  createCourse,
  getAllCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
  assignTeacher,
  getCoursesByDepartment,
  getCoursesByTeacher
};
