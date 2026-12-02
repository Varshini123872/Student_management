
const Trainer = require("../models/TrainerModel")



const getTrainer =  async(req,res)=>{
    try{
        let result = {}
        const data = req.query.name

        if(data){
            result = await Trainer.find({name:data})
            req.send({
                data:result,
            });
        }else{
            result = await Trainer.find()
            res.send({
                data:result,
            })
        }
        
    }catch(err){
        res.send({
            data:result,
        })
    }
}



const addTrainer = async(req,res)=>{
    try{
        const user = req.body
        const reg= new Trainer(user)
        const result = await reg.save();
        res.status(200).json({
            message:'data saved',
            data : result,
        })
    }
    catch(err){
        res.send(err)
    }
}

const updateTrainer = async(req,res)=>{
    try{

        let id = req.params.id

        let updatedata = req.body

        let result = await Trainer.findByIdAndUpdate(id,updatedata,{returnDocument: 'after'})


        res.send({
            message:"data updated ",
            data:result
        })

    }catch(err){
            res.send(err)
    }
}

const deleteTrainer = async (req, res) => {
    try {

        let id = req.query.id

        let result = await Trainer.findByIdAndDelete(id)

        res.send({
            message: "Data deleted successfully",
            data: result
        })

    } catch (err) {
        res.send(err)
    }
}



module.exports = {getTrainer,addTrainer,updateTrainer,deleteTrainer}