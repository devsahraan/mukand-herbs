const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true,
      unique: true
    },
    password: {
      type: String,
      required: true
    },
    isVerified: {
      type: Boolean,
      default: false
    },
    otp: {
      type: Number,
      required: true
    },
    phone: {
      type: Number
    },
    address: {
      type: String
    }
  },
  {
    database: "mukandherbs" 
  }
);

module.exports = mongoose.model("User", userSchema);
