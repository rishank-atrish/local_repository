const express = require("express");
const router = express.Router();

// Get all courses
router.get("/", async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      message: "Courses endpoint - Coming soon",
      courses: []
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// Get course by ID
router.get("/:id", async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      message: "Course detail endpoint - Coming soon"
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;
