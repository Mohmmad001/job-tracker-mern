const jwt = require("jsonwebtoken");
require("dotenv").config();
const checkToken = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token || !token.startsWith("Bearer")) {
    return res.status(401).json({ msg: "You have to login or register" });
  }

  Realtoken = token.split(" ")[1];

  try {
    const decode = jwt.verify(Realtoken, process.env.JWT_SECERET);
    req.user = { userID: decode.id };
    next();
  } catch (err) {
    res.status(401).json({ msg: "You have to login or register" });
  }
};

module.exports = { checkToken };
