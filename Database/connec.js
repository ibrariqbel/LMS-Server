const mongoose = require('mongoose');

const connDb = async () => {
  try {
    const uri = 'mongodb+srv://sohailkhattana21_db_user:erp123@lms-system.vfjnzek.mongodb.net/LMS?tls=true&appName=LMS-System';
    await mongoose.connect(uri);
    console.log('✅ Database Connected on Atlas');
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
  }
};

module.exports = { connDb };
