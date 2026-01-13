import express from 'express';
import {User} from '../model/user.model.js'

import {getUser} from '../services/getUserbyId.services.js'

export const findUser=async(req,res,next)=>{
     const {id}=req.params;
    const u= await getUser(id);
     res.status(200).json(u);
}