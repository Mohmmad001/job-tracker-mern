const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

require("dotenv").config();

const User = mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      min: [3, "the username should be atleast 3 characters!"],
      max: [20, "the username should be maximum 20 characters!"],
    },
    email: {
      type: String,
      required: true,
      match: [
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
        "Please provide a valid email",
      ],
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

User.pre("save", async function () {
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

User.methods.getToken = function (id) {
  return jwt.sign({ id: this._id, name: this.name }, process.env.JWT_SECERET, {
    expiresIn: process.env.JWT_LIFETIME,
  });
};

User.methods.comparePassword = async function (password) {
  const isMatch = bcrypt.compare(password, this.password);
  return isMatch;
};

module.exports = mongoose.model("User", User);
