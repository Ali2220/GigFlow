require('dotenv').config()
const express = require('express')
const http = require('http')
const cookieParser = require("cookie-parser")
const connectDB = require('./src/config/db')
const authRoutes = require('./src/routes/authRoutes')

const app = express()
connectDB()

app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(cookieParser())


app.use('/api/auth', authRoutes)

app.listen(3000, () => {
    console.log('Server is running on port 3000');
})