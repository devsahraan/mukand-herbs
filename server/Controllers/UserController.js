const userValidation = require("../Validations/UserValidation");
const userSchema = require("../Models/userModel");
const bcrypt = require("bcrypt");

exports.RegisterUser = async (req, res) => {
  try {
    await userValidation.validateAsync(req.body);

    let { email, password } = req.body;

    const checkEmail = await userSchema.findOne({ email });

    if (checkEmail) {
      return res.status(400).json({
        message: "User already exists with this email.",
      });
    } else {
      const otp = Math.floor(100000 + Math.random() * 900000);

      const hashedPassword = await bcrypt.hash(password, 12);

      req.body.password = hashedPassword;
      req.body.otp = otp;

      const newUser = userSchema(req.body);

      await newUser.save();

      return res.status(201).json({
        message: "User Created Successfully",
        data: {
          id: newUser._id,
          email: newUser.email,
          name: newUser.name,
        },
      });
    }
  } catch (err) {
    console.error("Registration Error:", err);
    return res.status(500).json({
      message: "Internal Server Error",
      error: err.message,
    });
  }
};

exports.LoginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await userSchema.findOne({ email });

    if (user) {
      const isMatch = await bcrypt.compare(password, user.password);

      if (isMatch) {
        return res.status(200).json({
          message: "Login Successful",
          data: {
            id: user._id,
            email: user.email,
            name: user.name,
          },
        });
      } else {
        return res.status(400).json({
          message: "Invalid email or password.",
        });
      }
    } else {
      return res.status(400).json({
        message: "Invalid email or password.",
      });
    }
  } catch (err) {
    console.error("Login Error:", err);
    return res.status(500).json({
      message: "Internal Server Error",
      error: err.message,
    });
  }
};

exports.CompleteProfile = async (req, res) => {};

exports.GetUserProfile = async (req, res) => {};

exports.ForgotPassword = async (req, res) => {};

exports.ChangePassword = async (req, res) => {};

exports.DeleteAccount = async (req, res) => {};
