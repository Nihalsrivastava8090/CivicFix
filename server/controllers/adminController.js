import User from "../models/User.js";
import Issue from "../models/Issue.js";

// GET ALL USERS
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch users" });
  }
};

// UPDATE USER ROLE
export const updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.role = role;
    await user.save();

    res.json({ message: "User role updated" });
  } catch (error) {
    res.status(500).json({ message: "Failed to update role" });
  }
};

// BASIC ANALYTICS
export const getAdminStats = async (req, res) => {
  try {
    const totalIssues = await Issue.countDocuments();
    const resolvedIssues = await Issue.countDocuments({ status: "Resolved" });
    const pendingIssues = await Issue.countDocuments({ status: "Pending" });
    const users = await User.countDocuments();

    res.json({
      totalIssues,
      resolvedIssues,
      pendingIssues,
      users,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to load stats" });
  }
};
