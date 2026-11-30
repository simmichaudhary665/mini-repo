// Reads the JWT from the "Authorization: Bearer <token>" header.
// If valid, puts the user info on req.user. Login is optional here,
// so guests can still place orders (demo-friendly).
const jwt = require("jsonwebtoken");

module.exports = function optionalAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.replace("Bearer ", "");
  if (token) {
    try {
      req.user = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      // invalid token -> treat as guest
    }
  }
  next();
};
