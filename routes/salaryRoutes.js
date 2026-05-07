const express = require("express");
const router = express.Router();
const salaryController = require("../controller/salaryController")

router.post("/create", salaryController.createSalary);
 router.get("/select", salaryController.getSalaries);
 router.get("/select/:id", salaryController.getSalaryById);
 router.put("/update/:id", salaryController.updateSalary);
 router.delete("/delete/:id", salaryController.deleteSalary);

 module.exports = router;