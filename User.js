const mongoose = require('mongoose');

// Assignment Requirement: User must include a token field for single-device login
const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  token: { type: String, default: null }, // Stores the active session token
  cart_id: { type: Number },
  created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);