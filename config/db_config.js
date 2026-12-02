const mongoose = require('mongoose')

const connectdb = async()=>{

    try{
        await mongoose.connect(process.env.db_url)
        console.log("DB connected")
    }
    catch(err){
        console.log(err,'db error')
    }
}

module.exports = connectdb