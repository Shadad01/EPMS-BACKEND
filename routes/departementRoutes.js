const express = require("express");
const router = express.Router();
const departementController = require("../controller/departementController")

router.post("/create", require("../controller/departementController").createDepartment);
router.get("/select", require("../controller/departementController").getDepartments);
router.get("/select/:id", require("../controller/departementController").getDepartmentById);
router.put("/update/:id", require("../controller/departementController").updateDepartment);
router.delete("/delete/:id", require("../controller/departementController").deleteDepartment);

module.exports = router;