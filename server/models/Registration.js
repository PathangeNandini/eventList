const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  eventId: mongoose.Schema.Types.ObjectId
});

module.exports = mongoose.model("Registration", registrationSchema);    