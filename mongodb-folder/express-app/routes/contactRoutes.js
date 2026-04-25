// contact.js route
const express = require("express");
const router = express.Router();
const Message = require("../models/contact"); // Mongoose model

router.post("/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Basic validation
    if (!name || !email || !message) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // Save to database
    const newMessage = new Message({ name, email, message });
    await newMessage.save();

    // Respond to frontend
    res.json({ status: "success", message: "Message received!" });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
