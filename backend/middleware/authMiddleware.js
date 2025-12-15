const jwt = require("jsonwebtoken");

exports.authMiddleware = (roles = []) => (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.sendStatus(403);
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (roles.length && !roles.includes(decoded.role)) return res.sendStatus(403);
    req.user = decoded;
    next();
  } catch {
    return res.sendStatus(401);
  }
};
