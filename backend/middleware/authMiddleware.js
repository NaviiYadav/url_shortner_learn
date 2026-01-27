import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Unauthorized" });

  const decoded = jwt.verify(token, process.env.JWT_SECRET);  // no error handling is done here --> jwt.verify function can throw errors 
  req.user = decoded; 
  next();
};

export default authMiddleware;
