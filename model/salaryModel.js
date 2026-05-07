const mongoose = require("mongoose")

const salarySchema = new mongoose.Schema({
    employee: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee"
    },
    grossSalary: {
        type: Number,
        required: true
    },
    totalDeduction : {
        type: Number,
        required: true
    },
    netSalary: {
        type: Number,
        required: true
    },
    month: {
        type: Date,
        default: Date.now
    }
})

module.exports = mongoose.model("Salary",salarySchema)