import { User } from "../model/user.model.js";

export const getUser = async (id) => {
  try {
    if (!id) {
      const error = new Error("id is required");
      error.status = 400;
      return next(error);
    }
    const user = await User.findById(id);
    if (!user) {
      const error = new Error("User not found!");
      error.status = 404;
      return next(error);
    }
    return user;
  } catch (error) {
    console.log(error);
    next(error);
  }
};
