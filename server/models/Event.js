const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  title: String,
  image: String,
  description: String,
  location: String,
  tips: String,
  date: String,
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }
});

module.exports = mongoose.model("Event", eventSchema);