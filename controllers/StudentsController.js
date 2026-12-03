const Students = require("../models/StudentsModel");

const getStudents = async (req, res) => {
      try {
        let result = {};
        console.log("hello")
        const data = req.query.name;

      
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;

        const skip = (page - 1) * limit;

        if (data) {
          result = await Students.find({
            name: data,
            isDeleted: false
          })
            .skip(skip)
            .limit(limit);

          res.send({
            data: result,
          });

        } else {
          result = await Students.find({
            isDeleted: false
          })
            .skip(skip)
            .limit(limit);

          res.send({
            data: result,
          });
        }

      } catch (err) {
        res.send(err);
      }
    };

const addStudent = async (req, res) => {
  try {
     console.log("BODY:", req.body);
    const user = req.body;
    // const add = new Students(user);
    // const result = await add.save();
    const result = await Students.insertMany(user);
    res.status(200).json({
      message: "data saved",
      data: result,
    });
  } catch (err) {
    res.send(err);
  }
};

const updateStudent = async (req, res) => {
  try {
    let id = req.params.id;
    let updatedata = req.body;

    let result = await Students.findOneAndUpdate( { _id: id, isDeleted: false }, updatedata, { new: true });

    if(!result){
       return  res.status(400).json({
            message: "Student not found or already deleted"
        })
    }
    res.send({
      message: "Data updated successfully",
      data: result
    });

  } catch (err) {
    res.send(err);
  }
};

const deleteStudent = async (req, res) => {
  try {
    let result = await Students.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false }, 
      {
        isDeleted: true,
        deletedAt: new Date(),
      },
      { new: true }
    );
    if(!result){
       return  res.status(400).json({
            message:"data not found or  already deleted"
        })
    }
    res.send({
      message: "Data deleted successfully",
      data: result,
    });

  } catch (err) {
    res.send(err);
  }
};

module.exports = { getStudents, addStudent, updateStudent, deleteStudent };
