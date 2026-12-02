
require('dotenv').config();
const express = require('express')

const connectdb = require('./config/db_config')
const StudentRoutes = require("./routes/StudentRoutes")
const TrainerRoutes = require("./routes/TrainerRoutes")

const app = express()
app.use(express.json())

app.use("/students",StudentRoutes)
app.use("/trainer",TrainerRoutes)


const serverStart = async()=>{
    try{
        await connectdb()
        app.listen(process.env.port,()=>{
            console.log("server start")
        })
    }catch(err){
        console.log("Server startup failed:", err)
    }
}

serverStart()