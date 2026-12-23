const userModel = require('../models/user.model')


async function registerUser(req,res){
    const { fullName , email, password} = req.body

    const isEmailAlreadyExist = await userModel.findOne({email})

    if(isEmailAlreadyExist){
          return res.status(400).json({
            message  : "Email is already exist! Try another Email "
          })
    }



    const user  = userModel.create({
        email : email,
        fullName : fullName,
        password : password
    })

    return res.status(200).json({
       user , email,password,fullName , message : "user created"
    })



    
 }

module.exports = registerUser