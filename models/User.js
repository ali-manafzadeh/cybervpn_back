// models/User.js - Mongoose model for the user/device data
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  deviceId: {
    type: String,
    required: true,
    unique: true, // Ensures deviceId is unique to prevent duplicates
  },
}, { timestamps: true }); // Adds createdAt and updatedAt fields

const User = mongoose.model('User', userSchema);

module.exports = User;