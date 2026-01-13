
import express from 'express';
import {User} from '../model/user.model.js';
import bcrypt from 'bcryptjs';


export const register= async(req,res,next)=>{
   try {
     const{username,name,email,password,role}=req.body;

     const salt=bcrypt.genSaltSync(10);
     const hash=bcrypt.hashSync(password,salt);

        const result =await User.create({
            username,
            name,
            email,
            password:hash,
            role
        })
        
        res.status(201).json({id:result._id});
   } catch (error) {
    console.log(error);
    next(error)
   }}