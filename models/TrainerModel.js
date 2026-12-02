const mongoose =require('mongoose')
const TrainerSchema = new mongoose.Schema(
    {
        name:{
            type:String,
            required:true,
            trim: true,
        },

        phone:{
            type:String,
            required:true,
            unique:true,

        },
        email:{
            type: String,
            required: true,
            unique:true,
            lowercase: true
            
        },
        techStack:{
            type: String,
            required: true,
            
        },
        experience_years:{
            type: Number,
            min:0,
            default:0            
        },
        joining_date: {
            type:Date
        },
        gender: {
            type: String,
            enum: ['Male', 'Female', 'Other']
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
const Trainer = mongoose.model("Trainer" , TrainerSchema)
module.exports = Trainer
