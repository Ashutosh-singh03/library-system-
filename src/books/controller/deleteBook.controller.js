import {Book} from '../model/book.model.js';

export const deleteBook=async(req ,res ,next)=>{
   try {
      const {id}=req.params;
     if(!id){
        const error=new Error("Please provide book Id!");
        error.status=400;
        return next(error);
     }

     const deletebook=await Book.findByIdAndDelete(id);
     if(!deletebook){
        const error=new Error("Book not found!");
            error.status=404;
            return next(error);        
     }
     res.status(200).json({
        message:"Book deleted Successfully",
        data:deletebook
     });
   } catch (error) {
     console.log(error);
     next(error);
   }
}