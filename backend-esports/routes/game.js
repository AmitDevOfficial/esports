const router = require("express").Router();
const GamerCard = require("../models/Game");

// CREATE
router.post("/", async (req, res) => {
  try {
    const card = await GamerCard.create(req.body);
    res.json(card);
  } catch (err) {
    res.status(500).json({ msg: "Error creating card" });
  }
});

// GET ALL
router.get("/", async (req, res) => {
  try {
    const cards = await GamerCard.find();
    res.json(cards);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching cards" });
  }
});

// UPDATE
router.put("/:id", async (req, res) => {
  try {
    const updated = await GamerCard.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ msg: "Error updating card" });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    await GamerCard.findByIdAndDelete(req.params.id);
    res.json({ msg: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ msg: "Error deleting card" });
  }
});

module.exports = router;