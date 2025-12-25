const adminSchema = require("../Models/adminModel");
const adminValidation = require("../Validations/AdminValidation");
const bcrypt = require("bcrypt");

exports.RegisterAdmin = async (req, res) => {
  try {
    await adminValidation.validateAsync(req.body);
    const {email, password } = req.body;

    const findAdmin = await adminSchema.findOne({ email });

    if (findAdmin) {
      return res.status(400).json({
        message: "Admin with this email already exists.",
      });
    } else {
      const otp = Math.floor(100000 + Math.random() * 900000);
      req.body.otp = otp;

      const hashPassword = await bcrypt.hash(password, 12);
      req.body.password = hashPassword;

      const newAdmin = adminSchema(req.body);
      await newAdmin.save();

      return res.status(201).json({
        message: "Admin Registered Successfully",
        data: {
          id: newAdmin._id,
          username: newAdmin.username,
          email: newAdmin.email,
        },
      });
    }
  } catch (err) {
    return res.status(500).json({
      message: "Internal Server Error",
      error: err.message,
    });
  }
};

exports.LoginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const findAdmin = await adminSchema.findOne({ email });

    if (findAdmin) {
      const isMatch = await bcrypt.compare(password, findAdmin.password);
      if (isMatch) {
        return res.status(200).json({
          message: "Admin Logged In Successfully",
          data: {
            id: findAdmin._id,
            username: findAdmin.username,
            email: findAdmin.email,
          },
        });
      } else {
        return res.status(400).json({
          message: "Invalid Credentials",
        })
      }
    } else {
      return res.status(400).json({
        message: "Admin not found",
      })
    }
  } catch (err) {
    return res.status(500).json({
      message: "Internal Server Error",
      error: err.message,
    })
  }
};

exports.GetAllAdmins = async (req, res) => {
   // This function is yet to be implemented
}

exports.ChangeCredentials = async (req, res) => {
    // This function is yet to be implemented
}

exports.DeleteAdmin = async (req, res) => {
  try{
    const {adminId} = req.body;

    const deleteAdmin = await adminSchema.findByIdAndDelete(adminId);

    if(deleteAdmin){
      return res.status(200).json({
        message: "Admin Deleted Successfully"
      })
    } else {
      return res.status(400).json({
        message: "Admin not found"
      })
    }
  } catch (err){
    return res.status(500).json({
      message: "Internal Server Error",
      error: err.message,
    })
  }
}
