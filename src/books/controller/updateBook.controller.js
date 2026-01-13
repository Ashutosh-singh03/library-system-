import { Book } from "../model/book.model.js";

export const updateBook = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) {
      const error = new Error("Please provide book id!");
      error.status = 400;
      return next(error);
    }
    const updateData = req.body;
    const updatebook = await Book.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });
    if (!updatebook) {
      const error = new Error("No Book Found!");
      error.status = 404;
      return next(error);
    }
    res.status(200).json({
      message: "Book updated Successfully",
      data: updatebook,
    });
  } catch (error) {
    console.log(error);
    next(error);
  }
};
