const mongoose = require('mongoose');
const validator = require('validator'); // Email format validation
const bcrypt = require('bcryptjs');     // Password encryption

const UserSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    validate: {
      validator: validator.isEmail,
      message: 'Invalid email format'
    }
  },

  password: {
    type: String,
    required: true,
    minlength: [6, 'Password must be at least 6 characters']
  },

  // Used by the Account Settings page
  firstName: { type: String, trim: true, maxlength: 40, default: '' },
  lastName:  { type: String, trim: true, maxlength: 40, default: '' },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Runs before saving: re-encrypts only when the password changed
UserSchema.pre('save', async function () {
  if (!this.isModified('password')) return;

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

module.exports = mongoose.model('Users', UserSchema);
