const mongoose =require('mongoose')
const StudentSchema = new mongoose.Schema(
    {
        name:{
            type: String,
            required: true,
            trim: true
        },
        phone:{
            type: String,
            required: true,
            unique:true
        },
        age:{
            type: Number,
            required: true,
            min:0,
            max:100
            
        },
        email:{
            type: String,
            required: true,
            unique:true,
            lowercase: true            
        },
        qualification:{
            type: String,
            required: true,
            
        },
        passed_out_year:{
            type: Number,
            required: true,
            
        },
        gender: {
            type: String,
            enum: ['Male', 'Female', 'Other']
        },
        city:{
            type: String,
            required: true,
            
        },
        
        isDeleted: {
            type: Boolean,
            default: false
        },

        deletedAt: {
            type: Date,
            default: null
        }
    },
    {
        timestamps:true
    }
  
)
const Students = mongoose.model("Students" , StudentSchema)
module.exports = Students
