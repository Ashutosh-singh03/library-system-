import {User} from '../model/user.model.js'

export const findAllUser=async(req,res,next)=>{
try {
        const users=await User.find();
    if(!users){
        const error=new Error("No user found");
        error.status=404;
        return  next(error);
    }
     res.status(200).json(users);
} catch (error) {
    console.log(error);
    return next(error);
}
}