import {Book} from '../model/book.model.js'

export const registerBook=async(req , res ,next)=>{
     try {
        const {title,author,ISBN,category,language}=req.body;
        if(!title || !author || !ISBN || !category || !language){
            const error=new Error("All fields are required!");
            error.status=400;
            return next(error);
        }
        const books=await Book.create({
            title,
            author,
            ISBN,
            category,
            language});
            res.status(200).json({id:books._id});
     } catch (error) {
        console.log(error);
        next(error);
     }
}