const express = require('express')
const cors = require('cors')

const connectDB = require ('./config/db')

const employeeRoutes = require ('./routes/employeeRoutes')
const departementRoutes = require('./routes/departementRoutes')
const salaryRoutes = require('./routes/salaryRoutes')
const adminRoutes = require('./routes/AdminRoutes')

const app = express ()

app.use(express.json())
app.use(cors())

connectDB()

app.use('/employee', employeeRoutes)
app.use('/departement',departementRoutes)
app.use('/salary', salaryRoutes)
app.use("/admin", adminRoutes);

app.listen(5000, (req,res) =>{
    console.log('Server is running on port 5000')
})


