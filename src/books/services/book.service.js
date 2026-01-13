const listBooks = async (input) => {
  const books = await Book.find();
  if (!books) {
    const error = new Error("No user found!");
    error.status = 404;
    return next(error);
  }
  return books;
};

export default listBooks