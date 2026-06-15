const Employee = require("../models/Employee");

// ADD EMPLOYEE
exports.addEmployee = async (req, res) => {
    try {
        const emp = new Employee(req.body);
        await emp.save();

        res.json({ message: "Employee added", emp });
    } catch (err) {
        res.status(500).json(err);
    }
};

// GET ALL EMPLOYEES
exports.getAllEmployees = async (req, res) => {
    try {
        const data = await Employee.find();
        res.json(data);
    } catch (err) {
        res.status(500).json(err);
    }
};

// UPDATE EMPLOYEE
exports.updateEmployee = async (req, res) => {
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
};

// DELETE EMPLOYEE
exports.deleteEmployee = async (req, res) => {
    try {
        await Employee.findByIdAndDelete(req.params.id);

        res.json({ message: "Deleted successfully" });
    } catch (err) {
        res.status(500).json(err);
    }
};