import { User } from "../model/user.model.js";

export const updateUserById = async (id, updatedUser) => {
  try {
    if (!id) {
      const error = new Error("Please provide id");
      error.status = 400;
      return next(error);
    }

    if (Object.keys(updateUser).length == 0) {
      const error = new Error("Please Provide at least one field!");
      error.status = 400;
      return next(error);
    }
    const user = await User.findByIdAndUpdate(id, updatedUser, {
      new: true,
      runValidators: true,
    });
    if (!user) {
      const error = new Error("User not found");
      error.status = 404;
      return next(error);
    }
    return user;
  } catch (error) {
    console.log(error);
    return next(error);
  }
};
