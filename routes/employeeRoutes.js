const express = require("express");
const router = express.Router();
const Employee = require("../models/Employee");
const authMiddleware = require("../middleware/authMiddleware");

// CREATE EMPLOYEE
router.post("/add", authMiddleware, async (req, res) => {
  try {
    const emp = new Employee({
      ...req.body,
      userId: req.user.id   // 🔥 IMPORTANT
    });

    await emp.save();

    res.json({
      message: "Employee added",
      emp
    });
  } catch (err) {
    res.status(500).json(err);
  }
});

// GET ONLY LOGGED-IN USER EMPLOYEES
router.get("/all", authMiddleware, async (req, res) => {
  try {
    const data = await Employee.find({
      userId: req.user.id   // 🔥 IMPORTANT FILTER
    });

    res.json(data);
  } catch (err) {
    res.status(500).json(err);
  }
});

// UPDATE (SAFE)
router.put("/update/:id", authMiddleware, async (req, res) => {
  try {
    const updated = await Employee.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.id   // 🔥 security
      },
      req.body,
      { new: true }
    );

    res.json({ message: "Updated", updated });
  } catch (err) {
    res.status(500).json(err);
  }
});

// DELETE (SAFE)
router.delete("/delete/:id", authMiddleware, async (req, res) => {
  try {
    await Employee.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id
    });

    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;