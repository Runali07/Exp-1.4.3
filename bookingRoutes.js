const express = require("express");
const router = express.Router();
const redisClient = require("./redisClient");
const Booking = require("./models/booking.js");

let totalSeats = 100;

router.post("/book", async (req, res) => {

  try {

    const lock = await redisClient.set("seat_lock", "locked", {
      NX: true,
      EX: 5
    });

    if (!lock) {
      return res.status(409).json({ message: "Seat currently locked. Try again." });
    }

    const remaining = await redisClient.get("remainingSeats");

    let seats = remaining ? parseInt(remaining) : totalSeats;

    if (seats <= 0) {
      return res.status(400).json({ message: "No seats available" });
    }

    seats--;

    await redisClient.set("remainingSeats", seats);

    const bookingId = Date.now();

    const booking = new Booking({
      user: req.body.user,
      seatNumber: seats + 1,
      bookingId
    });

    await booking.save();

    await redisClient.del("seat_lock");

    res.json({
      success: true,
      bookingId,
      remaining: seats
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }

});

module.exports = router;