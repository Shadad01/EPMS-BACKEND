const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  employeeNumber: {
    type: String,
    required: true,
    unique: true
  },
  firstName: {
    type: String,
    required: true
  },
  lastName: {
    type: String,
    required: true
  },
  position: {
    type: String
  },
  address: {
    type: String
  },
  telephone: {
    type: String
  },
  gender: {
    type: String
  },
  hiredDate: {
    type: Date,
    default: Date.now
  },
  department: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Department"
  }
});

module.exports = mongoose.model("Employee", employeeSchema);