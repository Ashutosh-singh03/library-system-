const validate=(req,res,next)=>{
    const{username,name,email,password,role}=req.body;
    if(!name || !username || !email || !password || !role){
        res.status(400).json({
            message:"All fields are required!",
            success:false,
        })
    }
    next()
}

export default validate;