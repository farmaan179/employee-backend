const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  const authHeader = req.header("Authorization");

  console.log("AUTH HEADER =", authHeader); // 👈 yaha

  if (!authHeader) {
    return res.status(401).json({
      message: "No token, access denied",
    });
  }

  try {
    const token = authHeader.split(" ")[1];

    console.log("TOKEN =", token); // 👈 yaha

    const verified = jwt.verify(token, process.env.JWT_SECRET);

    req.user = verified;
    next();
  } catch (err) {
    console.log("JWT ERROR =", err.message); // 👈 yaha

    return res.status(400).json({
      message: err.message,
    });
  }
};

module.exports = authMiddleware;