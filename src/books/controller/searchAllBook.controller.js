import {Book} from '../model/book.model.js'
import listBooks from '../services/book.service.js';

export const searchAllBook=async(req , res ,next)=>{
    try {
        const books=await listBooks(req.query)
        res.json()
    } catch (error) {
        console.log(error);
        next(error);
    }
}