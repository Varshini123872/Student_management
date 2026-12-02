const express = require('express')

const router = express.Router()

const {getTrainer,addTrainer,updateTrainer,deleteTrainer} = require("../controllers/TrainerController")

router.get("/", getTrainer)

router.post("/",addTrainer)

router.put("/:id",updateTrainer)

router.delete("/:id",deleteTrainer)



module.exports = router;


