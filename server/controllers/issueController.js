import Issue from "../models/Issue.js";

// CREATE ISSUE
export const createIssue = async (req, res) => {
  try {
    const { title, description, category } = req.body;

    const issue = await Issue.create({
      title,
      description,
      category,
      reportedBy: req.user.id,
    });

    res.status(201).json(issue);
  } catch (error) {
    res.status(500).json({ message: "Failed to create issue" });
  }
};

// GET MY ISSUES (CITIZEN)
export const getMyIssues = async (req, res) => {
  try {
    const issues = await Issue.find({
      reportedBy: req.user.id,
    }).sort({ createdAt: -1 });

    res.json(issues);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch issues" });
  }
};

// UPDATE ISSUE STATUS (PHASE 4)
export const updateIssueStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const issue = await Issue.findById(req.params.id);
    if (!issue) {
      return res.status(404).json({ message: "Issue not found" });
    }

    issue.status = status;
    await issue.save();

    res.json(issue);
  } catch (error) {
    res.status(500).json({ message: "Failed to update issue status" });
  }
};
// GET ALL ISSUES (AUTHORITY)
export const getAllIssues = async (req, res) => {
  try {
    const issues = await Issue.find()
      .populate("reportedBy", "name email")
      .sort({ createdAt: -1 });

    res.json(issues);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch all issues" });
  }
};
// ADMIN ANALYTICS
export const getAdminStats = async (req, res) => {
  try {
    const totalIssues = await Issue.countDocuments();
    const pending = await Issue.countDocuments({ status: "Pending" });
    const inProgress = await Issue.countDocuments({ status: "In Progress" });
    const resolved = await Issue.countDocuments({ status: "Resolved" });

    res.json({
      totalIssues,
      pending,
      inProgress,
      resolved,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch admin stats" });
  }
};
// ANALYTICS DASHBOARD DATA
export const getIssueAnalytics = async (req, res) => {
  try {
    const totalIssues = await Issue.countDocuments();

    const statusStats = await Issue.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);

    const categoryStats = await Issue.aggregate([
      { $group: { _id: "$category", count: { $sum: 1 } } },
    ]);

    res.json({
      totalIssues,
      statusStats,
      categoryStats,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch analytics" });
  }
};
