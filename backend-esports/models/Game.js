const mongoose = require("mongoose");

const gamerCardSchema = new mongoose.Schema(
  {
    name: String,
    game: String,
    rank: String,
    score: Number,
    avatar: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Game", gamerCardSchema);