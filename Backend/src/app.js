// create server
const express = require('express')
const authRouter = require('../src/routes/auth.routes.js')


const app = express();
app.use(express.json())

// app.get("/", (req,res) =>{
//     res.send("Hello world")
// })

app.use('/api/auth', authRouter)


module.exports = app;  