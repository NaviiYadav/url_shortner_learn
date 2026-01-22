const validateUrl = (req, res, next) => {
  const { longUrl } = req.body;

  try {
    new URL(longUrl);
    next();
  } catch {
    res.status(400).json({ message: "Invalid URL" });
  }
};

export default validateUrl;
