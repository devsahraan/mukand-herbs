const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema({
    
    username:{
        type: String,
        required: true
    },
    email:{
        type: String,
        required: true,
        unique: true
    },
    image:{
        type:String,
    },
    password: {
        type: String,
        required:true
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    otp:{
        type: Number,
        required: true
    }
    },
    {
        database: "mukandherbs"
    }


);

module.exports = mongoose.model("Admin" , adminSchema);