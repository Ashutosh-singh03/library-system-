import { User } from "../model/user.model.js";
import { updateUserById } from "../services/updateUser.services.js";

export const updateUser = async (req, res, next) => {
const { id } = req.params;
const updatedUser=req.body;
const data= await updateUserById(id,updatedUser);

  res.status(200).json({
      message: "User updated Succesfuly!",
      data: data,
    });

};
