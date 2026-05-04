const jwt = require("jsonwebtoken");

exports.verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ msg: "No token" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret123");
    req.user = decoded;
    next();
  } catch (error) {
    console.error("Token verification error:", error);
    res.status(401).json({ msg: "Invalid token" });
  }
};

exports.allowRoles =
  (...roles) =>
  (req, res, next) => {
    const userRole = req.user?.role || req.user?.userRole;

    if (!userRole || !roles.includes(userRole)) {
      return res.status(403).json({
        msg: "Access denied",
        userRole: userRole,
        requiredRoles: roles,
      });
    }
    next();
  };
