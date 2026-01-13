import {Book} from '../model/book.model.js';

export const searchBook=async(req , res ,next)=>{
   try {
     const {id}=req.params;
    if(!id){
        const error=new Error("Please provide id!");
        error.status=400;
        return next(error);
    }
    const book= await Book.findById(id);
     res.status(200).json({
        message:"User",
        data:book
     })
   } catch (error) {
    console.log(error);
    next(error);
   }
}