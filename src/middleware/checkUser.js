import { User } from "../users/model/user.model.js"

const checkUser=async(req,res,next)=>{
    const {username} =req.body;
    const user=await User.findOne({username});
    if(user){
       return  res.status(400).json({
            succes:false,
            message:"User already exist!"
        })
    }
    next();
}

export default checkUser;