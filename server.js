const http = require('http');
const express = require('express');
const { mongo } = require('mongoose');
const app = express();
const dotenv = require('dotenv').config();
const connectDB = require('./config/db')
const userRoutes = require('./routes/signup')
const eventRoutes = require('./routes/eventRoutes')

app.use(express.json());

connectDB(); 


app.use(userRoutes);
app.use(eventRoutes);

app.use('/',(req,res)=>{
    res.send("hello from the server")
});


app.listen(process.env.PORT,(req,res)=>{
    console.log("server is running at the PORT:3000)")
});