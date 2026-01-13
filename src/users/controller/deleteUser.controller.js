import { User } from "../model/user.model.js";

export const deleteUser = async (req, res, next) => {
  const { id } = req.params;
  if (!id) {
    const error = new Error("Please provide id");
    error.status = 400;
    return next(error);
  }

  const user = await User.findByIdAndDelete(id);

  if (!user) {
    const error = new Error("User not find!");
    error.status = 404;
    return next(error);
  }
  res.status(200).json(user);
};
