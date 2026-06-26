exports.validateTask = (req, res, next) => {
  const { title } = req.body;

  if (!title || title.trim() === "") {
    return res.status(400).json({
      message: "Title is required",
    });
  }
  if (title.length > 20) {
    return res.status(400).json({
      message: "Title should not exceed 20 characters",
    });
  }
  next();
};
