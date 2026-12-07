const User = require('../models/users');
const Task = require('../models/tasks');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// User data that is safe to send to the browser (without the password)
const publicUser = (u) => ({
  id: u._id,
  email: u.email,
  firstName: u.firstName,
  lastName: u.lastName,
  createdAt: u.createdAt
});

// POST /app/auth/register
exports.registerUser = async (req, res) => {
  try {
    const { email, password, firstName, lastName } = req.body || {};

    // The model encrypts the password before saving
    const newUser = new User({ email, password, firstName, lastName });
    await newUser.save();

    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: 'That email is already registered' });
    }
    // Remove the technical "Users validation failed: ..." message prefix
    const detail = String(error.message).replace(/^[A-Za-z]+ validation failed: /, '');
    res.status(400).json({ message: 'Error registering user', error: detail });
  }
};

// POST /app/auth/login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email: String(email).toLowerCase().trim() });
    const isValid = user ? await bcrypt.compare(password, user.password) : false;

    // Use the same message for nonexistent accounts and incorrect passwords
    // so registered email addresses are not disclosed.
    if (!isValid) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ message: 'Login successful', token });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// GET /app/auth/me (protected)
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ user: publicUser(user) });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// PUT /app/auth/me (protected)
// Accepts { firstName, lastName } and/or { currentPassword, newPassword }
exports.updateMe = async (req, res) => {
  try {
    const { firstName, lastName, currentPassword, newPassword } = req.body || {};
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    if (firstName !== undefined) user.firstName = firstName;
    if (lastName !== undefined) user.lastName = lastName;

    if (newPassword !== undefined) {
      const ok = currentPassword && await bcrypt.compare(currentPassword, user.password);
      if (!ok) return res.status(400).json({ message: 'Current password is incorrect' });
      user.password = newPassword; // The model encrypts it before saving
    }

    await user.save();
    res.json({ message: 'Account updated', user: publicUser(user) });
  } catch (error) {
    const detail = String(error.message).replace(/^[A-Za-z]+ validation failed: /, '');
    res.status(400).json({ message: 'Error updating account', error: detail });
  }
};

// DELETE /app/auth/me (protected) - body: { password }
exports.deleteMe = async (req, res) => {
  try {
    const { password } = req.body || {};
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    // Ask for the password again before deleting. Use 400 (not 401)
    // so the browser does not interpret the error as an expired session.
    const ok = password && await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ message: 'Incorrect password' });

    await Task.deleteMany({ user_id: user._id }); // Also delete the user's routines
    await user.deleteOne();

    res.json({ message: 'Account deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
