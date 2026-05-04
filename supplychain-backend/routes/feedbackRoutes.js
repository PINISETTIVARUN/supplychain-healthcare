const express = require("express");
const Feedback = require("../models/Feedback");
const { verifyToken, allowRoles } = require("../middleware/auth");

const router = express.Router();

// GET all feedback (admin only)
router.get("/", verifyToken, allowRoles("admin"), async (req, res) => {
  try {
    const feedbacks = await Feedback.find()
      .populate("userId", "name email")
      .sort({ createdAt: -1 });
    res.json(feedbacks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET feedback stats
router.get(
  "/stats/summary",
  verifyToken,
  allowRoles("admin"),
  async (req, res) => {
    try {
      const total = await Feedback.countDocuments();
      const byCategory = await Feedback.aggregate([
        { $group: { _id: "$category", count: { $sum: 1 } } },
      ]);
      const byStatus = await Feedback.aggregate([
        { $group: { _id: "$status", count: { $sum: 1 } } },
      ]);
      const avgRating = await Feedback.aggregate([
        { $match: { rating: { $ne: null } } },
        { $group: { _id: null, average: { $avg: "$rating" } } },
      ]);

      res.json({
        total,
        byCategory,
        byStatus,
        averageRating: avgRating[0]?.average || 0,
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
);

// CREATE feedback
router.post("/", verifyToken, async (req, res) => {
  try {
    const { category, title, message, rating, page } = req.body;
    const user = req.user;

    if (!category || !title || !message) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const feedback = new Feedback({
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      category,
      title,
      message,
      rating,
      page,
    });

    await feedback.save();
    res.status(201).json({ message: "Thank you for your feedback!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE feedback status (admin only)
router.put(
  "/:id/status",
  verifyToken,
  allowRoles("admin"),
  async (req, res) => {
    try {
      const { status } = req.body;
      const feedback = await Feedback.findByIdAndUpdate(
        req.params.id,
        { status },
        { new: true },
      );
      res.json(feedback);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
);

// DELETE feedback (admin only)
router.delete("/:id", verifyToken, allowRoles("admin"), async (req, res) => {
  try {
    await Feedback.findByIdAndDelete(req.params.id);
    res.json({ message: "Feedback deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
