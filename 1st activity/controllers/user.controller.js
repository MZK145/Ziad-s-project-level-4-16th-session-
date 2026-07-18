const User = require('../models/User');
const { handleValidationErrors } = require('../utils/errorHandler');

const registerUser = async (req, res) => {
  const err = handleValidationErrors(req, res);
  if (err) return;

  try {
    const { name, email, password, role } = req.body;
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({ success: false, message: 'Email already registered' });
    }
    const user = await User.create({ name, email, password, role });
    return res.status(201).json({
      success: true,
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (error) {
    // ✅ Generic error response
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

const getUserById = async (req, res) => {
  const err = handleValidationErrors(req, res);
  if (err) return;

  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    return res.status(200).json({ success: true, user });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

const listUsers = async (req, res) => {
  const err = handleValidationErrors(req, res);
  if (err) return;

  try {
    const { page = 1, role } = req.query;
    const filter = role ? { role } : {};
    const users = await User.find(filter).select('-password').limit(10).skip((page - 1) * 10);
    return res.status(200).json({ success: true, users });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

module.exports = { registerUser, getUserById, listUsers };
