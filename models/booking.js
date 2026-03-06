const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  user: String,
  seatNumber: Number,
  bookingId: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Booking", bookingSchema);