const User = require("../model/user");

const Login = async (req, res) => {
  const { username } = req.body;
  const user = await User.findOne({ username });

  const token = user.getToken();
  res.status(200).json({ msg: "user Logged in", token });
};

const Register = async (req, res) => {
  // crete user
  const user = await User.create(req.body);
  const token = user.getToken();

  res.status(200).json({ msg: "user Created", token });
};

module.exports = { Login, Register };
