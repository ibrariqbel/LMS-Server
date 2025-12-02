const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    username : String,
    email:String,
    password:String,
     role: { 
    type: String, 
    enum: ["Student", "Teacher", "Coordinator", "HOD"], 
    required: true 
  },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User',userSchema)
module.exports = {User}
