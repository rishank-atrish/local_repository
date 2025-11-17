const express = require("express");
const router = express.Router();

// Admin dashboard - placeholder
router.get("/dashboard", async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      message: "Admin dashboard endpoint - Coming soon"
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;
