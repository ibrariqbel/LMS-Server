const { Teacher } = require('../Model/teacherModel');
const { User } = require('../Model/userModel');
const { Course } = require('../Model/courseModel');
const { messageHandler } = require('../Utils/messageHandler');

// Create teacher profile
const createTeacher = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);
    
    if (!user) {
      return messageHandler(res, 404, 'User not found');
    }

    if (user.role !== 'Teacher') {
      return messageHandler(res, 400, 'User must have Teacher role');
    }

    const existingTeacher = await Teacher.findOne({ userId: id });
    if (existingTeacher) {
      return messageHandler(res, 400, 'Teacher profile already exists for this user');
    }

    const { employeeId, department, courses } = req.body;

    if (!employeeId || !department) {
      return messageHandler(res, 400, 'Employee ID and department are required');
    }

    const existingEmployeeId = await Teacher.findOne({ employeeId });
    if (existingEmployeeId) {
      return messageHandler(res, 400, 'Employee ID already exists');
    }

    const newTeacher = await Teacher.create({
      userId: id,
      employeeId,
      department,
      courses: courses || []
    });

    const populatedTeacher = await Teacher.findById(newTeacher._id)
      .populate('userId', 'username email role');

    return messageHandler(res, 201, 'Teacher profile created successfully', populatedTeacher);
  } catch (error) {
    return messageHandler(res, 500, `Create Teacher Error: ${error.message}`);
  }
};

// Get all teachers
const getAllTeachers = async (req, res) => {
  try {
    const { department } = req.query;
    
    const filter = {};
    if (department) filter.department = department;

    const teachers = await Teacher.find(filter)
      .populate('userId', 'username email role');

    return messageHandler(res, 200, 'Teachers fetched successfully', teachers);
  } catch (error) {
    return messageHandler(res, 500, `Fetch Teachers Error: ${error.message}`);
  }
};

// Get teacher by ID
const getTeacherById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const teacher = await Teacher.findById(id)
      .populate('userId', 'username email role');

    if (!teacher) {
      return messageHandler(res, 404, 'Teacher not found');
    }

    // Get courses taught by teacher
    const courses = await Course.find({ teacher: id })
      .select('courseCode courseName credits semester');

    const teacherData = teacher.toObject();
    teacherData.coursesDetails = courses;

    return messageHandler(res, 200, 'Teacher fetched successfully', teacherData);
  } catch (error) {
    return messageHandler(res, 500, `Get Teacher Error: ${error.message}`);
  }
};

// Update teacher
const updateTeacher = async (req, res) => {
  try {
    const { id } = req.params;
    const { employeeId, department, courses } = req.body;

    const existingTeacher = await Teacher.findById(id);
    if (!existingTeacher) {
      return messageHandler(res, 404, 'Teacher not found');
    }

    if (employeeId && employeeId !== existingTeacher.employeeId) {
      const duplicateEmployeeId = await Teacher.findOne({ employeeId, _id: { $ne: id } });
      if (duplicateEmployeeId) {
        return messageHandler(res, 400, 'Employee ID already exists');
      }
    }

    const updateData = {};
    if (employeeId) updateData.employeeId = employeeId;
    if (department) updateData.department = department;
    if (courses) updateData.courses = courses;

    const teacher = await Teacher.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    ).populate('userId', 'username email role');

    return messageHandler(res, 200, 'Teacher updated successfully', teacher);
  } catch (error) {
    return messageHandler(res, 500, `Update Teacher Error: ${error.message}`);
  }
};

// Delete teacher
const deleteTeacher = async (req, res) => {
  try {
    const { id } = req.params;

    const teacher = await Teacher.findByIdAndDelete(id);
    if (!teacher) {
      return messageHandler(res, 404, 'Teacher not found');
    }

    // Remove teacher from courses
    await Course.updateMany(
      { teacher: id },
      { $unset: { teacher: 1 } }
    );

    return messageHandler(res, 200, 'Teacher deleted successfully');
  } catch (error) {
    return messageHandler(res, 500, `Delete Teacher Error: ${error.message}`);
  }
};

// Get teacher by user ID
const getTeacherByUserId = async (req, res) => {
  try {
    const { userId } = req.params;
    
    const teacher = await Teacher.findOne({ userId })
      .populate('userId', 'username email role');

    if (!teacher) {
      return messageHandler(res, 404, 'Teacher profile not found');
    }

    return messageHandler(res, 200, 'Teacher fetched successfully', teacher);
  } catch (error) {
    return messageHandler(res, 500, `Get Teacher Error: ${error.message}`);
  }
};

// Get teachers by department
const getTeachersByDepartment = async (req, res) => {
  try {
    const { department } = req.params;
    
    const teachers = await Teacher.find({ department })
      .populate('userId', 'username email role');

    return messageHandler(res, 200, 'Department teachers fetched successfully', teachers);
  } catch (error) {
    return messageHandler(res, 500, `Fetch Department Teachers Error: ${error.message}`);
  }
};

// Add course to teacher
const addCourseToTeacher = async (req, res) => {
  try {
    const { id } = req.params;
    const { courseCode } = req.body;

    const teacher = await Teacher.findById(id);
    if (!teacher) {
      return messageHandler(res, 404, 'Teacher not found');
    }

    if (teacher.courses.includes(courseCode)) {
      return messageHandler(res, 400, 'Course already assigned to teacher');
    }

    teacher.courses.push(courseCode);
    await teacher.save();

    return messageHandler(res, 200, 'Course added to teacher successfully', teacher);
  } catch (error) {
    return messageHandler(res, 500, `Add Course Error: ${error.message}`);
  }
};

// Remove course from teacher
const removeCourseFromTeacher = async (req, res) => {
  try {
    const { id } = req.params;
    const { courseCode } = req.body;

    const teacher = await Teacher.findById(id);
    if (!teacher) {
      return messageHandler(res, 404, 'Teacher not found');
    }

    teacher.courses = teacher.courses.filter(c => c !== courseCode);
    await teacher.save();

    return messageHandler(res, 200, 'Course removed from teacher successfully', teacher);
  } catch (error) {
    return messageHandler(res, 500, `Remove Course Error: ${error.message}`);
  }
};

module.exports = {
  createTeacher,
  getAllTeachers,
  getTeacherById,
  updateTeacher,
  deleteTeacher,
  getTeacherByUserId,
  getTeachersByDepartment,
  addCourseToTeacher,
  removeCourseFromTeacher
};
