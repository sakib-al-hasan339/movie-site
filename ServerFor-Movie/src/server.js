require("dotenv").config();
const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
const app = express();
let connectDB = require('./config/db')
let movieRoutes = require('./routes/movieRoutes')


const path = require("path");
require("dotenv").config({
  path: path.resolve(__dirname, "../.env"),
});

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
connectDB()
app.get('/',(req,res)=>{
    res.send('Hello World')
})




app.use('/api', movieRoutes)    


// Error handler MUST be after routes


app.listen(6100,()=>{

    console.log('Server is running on port 6100');
})

