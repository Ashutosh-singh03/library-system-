const error=(err,req,res,next)=>{
    console.log(err.stack);
    const statusCode=err.status || 500;
    res.status(statusCode).json({message:err.message})
}

export default error;