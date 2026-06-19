const router = require("express").Router();
const User = require("../models/User");

// GET ALL USERS (NO ROLE RESTRICTION)
router.get("/", async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;