const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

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

module.exports = mongoose.model("Employee", employeeSchema, "empData");