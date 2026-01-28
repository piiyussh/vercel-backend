const mongoose = require("mongoose");

const pasteSchema = new mongoose.Schema({
  content: {
    type: String,
    required: true
  },
  pasteId: {
    type: String,
    required: true,
    unique: true
  }
});

module.exports = mongoose.model("Paste", pasteSchema);
