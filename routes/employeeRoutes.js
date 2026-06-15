const express = require("express");
const router = express.Router();
const Employee = require("../models/Employee");
const authMiddleware = require("../middleware/authMiddleware");

// CREATE employee (protected)
router.post("/add", authMiddleware, async (req, res) => {
    try {
        const emp = new Employee(req.body);
        await emp.save();
        res.json({ message: "Employee added", emp });
    } catch (err) {
        res.status(500).json(err);
    }
});

// GET all employees (protected)
router.get("/all", authMiddleware, async (req, res) => {
    try {
        const data = await Employee.find();
        res.json(data);
    } catch (err) {
        res.status(500).json(err);
    }
});

// UPDATE employee (protected)
router.put("/update/:id", authMiddleware, async (req, res) => {
    try {
        const updated = await Employee.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json({ message: "Updated", updated });
    } catch (err) {
        res.status(500).json(err);
    }
});

// DELETE employee (protected)
router.delete("/delete/:id", authMiddleware, async (req, res) => {
    try {
        await Employee.findByIdAndDelete(req.params.id);
        res.json({ message: "Deleted successfully" });
    } catch (err) {
        res.status(500).json(err);
    }
});

module.exports = router;