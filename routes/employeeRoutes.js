const express = require("express");
const router = express.Router();
const employeeController = require("../controller/employeeController");

router.post("/create", employeeController.createEmployee);
router.get("/select", employeeController.getEmployees);
router.get("/select/:id", employeeController.getEmployeeById);
router.put("/update/:id", employeeController.updateEmployee);
router.delete("/delete/:id", employeeController.deleteEmployee);

module.exports = router;