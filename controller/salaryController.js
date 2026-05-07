const Salary = require("../model/salaryModel");
const Employee = require("../model/employeeModel");

//  CREATE SALARY
exports.createSalary = async (req, res) => {
  try {
    const { employee, grossSalary, totalDeduction, month } = req.body;

    const emp = await Employee.findById(employee);
    if (!emp) {
      return res.status(404).json({ message: "Employee not found" });
    }

    const netSalary = grossSalary - totalDeduction;

    const salary = await Salary.create({
      employee,
      grossSalary,
      totalDeduction,
      netSalary,
      month
    });

    res.status(201).json(salary);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


//  GET ALL SALARIES
exports.getSalaries = async (req, res) => {
  try {
    const salaries = await Salary.find().populate("employee");
    res.status(200).json(salaries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


//  GET SINGLE SALARY
exports.getSalaryById = async (req, res) => {
  try {
    const salary = await Salary.findById(req.params.id).populate("employee");

    if (!salary) {
      return res.status(404).json({ message: "Salary not found" });
    }

    res.status(200).json(salary);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


//  UPDATE SALARY
exports.updateSalary = async (req, res) => {
  try {
    const { grossSalary, totalDeduction } = req.body;

    const netSalary = grossSalary - totalDeduction;

    const salary = await Salary.findByIdAndUpdate(
      req.params.id,
      { ...req.body, netSalary },
      { new: true }
    );

    if (!salary) {
      return res.status(404).json({ message: "Salary not found" });
    }

    res.status(200).json(salary);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


//  DELETE SALARY
exports.deleteSalary = async (req, res) => {
  try {
    const salary = await Salary.findByIdAndDelete(req.params.id);

    if (!salary) {
      return res.status(404).json({ message: "Salary not found" });
    }

    res.status(200).json({ message: "Salary deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};