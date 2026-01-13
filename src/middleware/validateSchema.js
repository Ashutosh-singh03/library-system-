
import joi from 'joi';

export const validateBody=(Schema)=>{
    return (req ,res ,next)=>{
        const {error}=Schema.validate(req.body,{
            abortEarly:false,
            allowUnknown:false
        });
        if(error){
            const err=new Error("Validation Error!");
            err.status=400;
            return next(err);
        }
        next();
    }
}