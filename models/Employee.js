const mongoose = require("mongoose");

// EMPLOYEE SCHEMA
const employeeSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    phone: String,
    age: Number,
    address: String,
    empType: String,
    dept: String,
    salary: Number,
  },
  { timestamps: true }
);

// MODEL EXPORT
module.exports = mongoose.model("Employee", employeeSchema, "empData");