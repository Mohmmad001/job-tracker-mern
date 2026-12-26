const User = require("../model/user");
const wrapper = require("express-async-handler");
require("dotenv").config();

// Check if user exists
const CheckUser = wrapper(async (req, res, next) => {
  const { username, password } = req.body || {};

  if (!username || !password) {
    return res.status(400).json({
      msg: "Provide all info",
    });
  }

  const user = await User.findOne({ username });

  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({
      msg: "Username or password incorrect!",
    });
  }

  next();
});

const checkRegister = wrapper(async (req, res, next) => {
  console.log("hello");
  const username = req.body?.username;
  const email = req.body?.email;
  const password = req.body?.password;

  if (!username || !email || !password) {
    return res.status(400).json({ msg: "Please fill all fields" });
  }

  const user = await User.findOne({ username });
  const user2 = await User.findOne({ email });

  if (user || user2) {
    return res.status(409).json({
      msg: "Username or email already exists",
    });
  }
  next();
});

// Error handler
const errorHandler = (err = "can not found route", req, res, next) => {
  return res.status(500).json({ msg: err.message || err });
};

module.exports = { CheckUser, errorHandler, checkRegister };
