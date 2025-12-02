const { Student } = require('../Model/studentModel');
const { User } = require('../Model/userModel');
const { messageHandler } = require('../Utils/messageHandler');


const createStudent = async (req, res) => {
  try {
    const { id } = req.params; // Fixed: was params.body
    const user = await User.findById(id);
    
    if (!user) {
      return messageHandler(res, 404, 'User Not Found');
    }

    // Check if user role is Student
    if (user.role !== 'Student') {
      return messageHandler(res, 400, 'User must have Student role');
    }

    // Check if student profile already exists for this user
    const existingStudent = await Student.findOne({ user: id });
    if (existingStudent) {
      return messageHandler(res, 400, 'Student profile already exists for this user');
    }

    const { rollNo, department, semester, section } = req.body;

    if (!rollNo || !department || !semester) {
      return messageHandler(res, 400, 'Roll number, department, and semester are required');
    }

    // Check if roll number already exists
    const existingRollNo = await Student.findOne({ rollNo });
    if (existingRollNo) {
      return messageHandler(res, 400, 'Student with this Roll No already exists');
    }

    const newStudent = await Student.create({ 
      user: id, 
      rollNo, 
      department, 
      semester, 
      section 
    });
    
    const populatedStudent = await Student.findById(newStudent._id).populate('user', 'username email role');
    return messageHandler(res, 201, 'Student created successfully', populatedStudent);
  } catch (error) {
    return messageHandler(res, 500, `Create Student Error: ${error.message}`);
  }
};


const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find().populate('user', 'username email');
    return messageHandler(res, 200, "All students fetched successfully", students);
  } catch (error) {
    return messageHandler(res, 500, `Fetch Students Error: ${error.message}`);
  }
};


const getStudentById = async (req, res) => {
  try {
    const { id } = req.params;
    const student = await Student.findById(id).populate('user', 'username email');
    if (!student) {
      return messageHandler(res, 404, "Student not found");
    }
    return messageHandler(res, 200, "Student fetched successfully", student);
  } catch (error) {
    return messageHandler(res, 500, `Get Student Error: ${error.message}`);
  }
};


const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const { rollNo, department, semester, section } = req.body;
    
    // Check if student exists
    const existingStudent = await Student.findById(id);
    if (!existingStudent) {
      return messageHandler(res, 404, 'Student not found');
    }

    // If rollNo is being updated, check if it's already taken by another student
    if (rollNo && rollNo !== existingStudent.rollNo) {
      const duplicateRollNo = await Student.findOne({ rollNo, _id: { $ne: id } });
      if (duplicateRollNo) {
        return messageHandler(res, 400, 'Roll number already exists');
      }
    }

    // Update fields
    const updateData = {};
    if (rollNo) updateData.rollNo = rollNo;
    if (department) updateData.department = department;
    if (semester) updateData.semester = semester;
    if (section !== undefined) updateData.section = section;

    const student = await Student.findByIdAndUpdate(
      id, 
      updateData,
      { new: true, runValidators: true }
    ).populate('user', 'username email role');

    return messageHandler(res, 200, 'Student updated successfully', student);
  } catch (error) {
    return messageHandler(res, 500, `Update Student Error: ${error.message}`);
  }
};


const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const student = await Student.findByIdAndDelete(id);
    if (!student) {
      return messageHandler(res, 404, "Student not found");
    }
    return messageHandler(res, 200, "Student deleted successfully");
  } catch (error) {
    return messageHandler(res, 500, `Delete Student Error: ${error.message}`);
  }
};

module.exports = {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
};
