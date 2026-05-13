const express = require('express')
const router = express.Router()


const { registerAdmin, loginAdmin,verifyToken } = require('../controller/AdminController')

// const router = express.Router();

router.post("/register", registerAdmin);

router.post("/login", loginAdmin);
router.get("/verify", verifyToken)

module.exports =  router;