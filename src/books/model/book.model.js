import mongoose from 'mongoose';

const bookSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    author:{
        type:String,
        required:true
    },
    ISBN:{
        type:String,
        required:true
    },
    category:{
        type:String,
        required:true
    },
    language:{
        type:String,
        required:true
    }
},
{timestamps:true}
);

export const Book=mongoose.model("Book",bookSchema);