const Department = require("../model/departementModel");


// CREATE DEPARTMENT

exports.createDepartment = async (req, res) => {
  try {
    const dept = await Department.create(req.body);
    res.status(201).json(dept);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getDepartments = async (req, res) => {
  try {
    const depts = await Department.find();
    res.json(depts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get department by ID

exports.getDepartmentById = async (req, res) =>{
  try {
    const dept = await Department.findById(req.params.id);
    if(!dept){
      return res.status(404).json({ message: "Department not found" });
    }
    res.json(dept);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

//Update department
exports.updateDepartment = async (req, res) =>{
  try {

    const dept = await Department.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if(!dept){
      return res.status(404).json({ message: "Department not found" });
    }
    res.json(dept);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

//Delete department

exports.deleteDepartment = async (req,res) => {
  try {
    const dept = await Department.findByIdAndDelete(req.params.id);
    if(!dept){
      return res.status(404).json({ message: "Department not found" });
    }
    res.json({ message: "Department deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
