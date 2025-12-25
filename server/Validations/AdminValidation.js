const joi = require("joi");

const adminValidation = joi.object({

    username : joi.string().min(2).max(20).required().messages({
        "string.base" : "Username should be a type of string",
        "string.empty" : "Username cannot be an empty field",
        "string.min" : "Username should have a minimum length of 2",
        "string.max" : "Username should have a maximum length of 20",
        "any.required" : "Username is a required field"
    }),

    email : joi.string().trim().email().required().messages({
        "string.base":"Email should be a type of string",
        "string.empty" : "Email cannot be an empty field",
        "string.email" : "Please enter a valid email address",
        "any.required" : "Email is a required field"
    }),
    
    password: joi.string().min(6).max(20).required().pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])')).messages({
        "string.base":"Password should be a type of string",
        "string.empty" : "Password cannot be an empty field",
        "string.min" : "Password should have a minimum length of 6",
        "string.max" : "Password should have a maximum length of 20",
        "any.required" : "Password is a required field",
        "string.pattern.base": `Password must include at least one uppercase letter, one lowercase letter, one number, and one special character`,

    })
})

module.exports = adminValidation