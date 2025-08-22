const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const jwt =require('jsonwebtoken')
const register = require('./Auth')
require('dotenv').config()

mongoose.connect(process.env.Mongodb_url).then(()=>console.log("Database connected successfully")).catch(()=>console.log('error in connecting'))
const app =express()

app.use(cors())

app.use(express.json())
app.use('/auth',register)
const Port = process.env.Port||3000
app.listen(Port,()=>console.log(`Running on server ${Port}`))