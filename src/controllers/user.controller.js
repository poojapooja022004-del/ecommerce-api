const User = require("../models/user.model");
const bcrypt = require("bcrypt");

// GET PROFILE
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findOne({
      where: { userId: req.user.userId },
      attributes: { exclude: ["password"] }
    });

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE PROFILE
exports.updateProfile = async (req, res) => {
  try {
    const { firstName, lastName, phoneNumber } = req.body;

    await User.update(
      { firstName, lastName, phoneNumber },
      { where: { userId: req.user.userId } }
    );

    res.json({ message: "Profile updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CHANGE PASSWORD
exports.changePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;

    const user = await User.findOne({ where: { userId: req.user.userId } });

    const match = await bcrypt.compare(oldPassword, user.password);

    if (!match)
      return res.status(400).json({ message: "Old password is incorrect" });

    const hashed = await bcrypt.hash(newPassword, 10);

    await User.update(
      { password: hashed },
      { where: { userId: req.user.userId } }
    );

    res.json({ message: "Password updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
