const userModel = require('../models/user.model')
const bcrypt = require("bcrypt")


async function registerUser(req,res){
    const { fullName , email, password } = req.body

    const isEmailAlreadyExist = await userModel.findOne({email})

    if(isEmailAlreadyExist){
          return res.status(400).json({
            message  : "Email is already exist! Try another Email "
          })
    }

  const hashPassword =  await bcrypt.hash(password,10)


    const user  = await userModel.create({
        email : email,
        fullName : fullName,
        password : hashPassword
    })

    // console.log("BODY:", req.body);
    // // console.log("CONTENT TYPE:", req.headers["content-type"]);
    // //  console.log(password)


    return res.status(200).json({
       user, email,password,fullName , message : "user created"
    })
   
    
    
    

    
 }

module.exports = registerUser