// create server
const express = require('express')
const cookieParser = require('cookie-parser')
const authRouter = require('./routes/auth.routes')
const passengerRouter = require('.//routes/bookride.routes')
const cors = require('cors')

const app = express()
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))

app.get('/',(req,res)=>{
    res.send('Hello World')
})

app.use('/api/auth', authRouter)
app.use('/api/passenger', passengerRouter)

module.exports = app