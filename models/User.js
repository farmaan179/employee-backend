const mongoose = require("mongoose");

// USER SCHEMA
const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String
});

// MODEL EXPORT
module.exports = mongoose.model("User", userSchema);