const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,   //If the field is missing or left empty, Mongoose will throw a validation error and prevent the document from being saved.
    trim: true, // removes extra spaces
  },
  email: {
    type: String,
    required: true,
    lowercase: true, // converts to lowercase
    match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"], // basic validation
  },
  message: {
    type: String,
    required: true,
    minlength: 5, // at least 5 characters
  },
  createdAt: {
    type: Date,
    default: Date.now, // auto timestamp
  },
});

module.exports = mongoose.model("Message", messageSchema);
