const express = require("express");
const Router = express.Router();
const loginController = require("../controller/login");
const auth = require("../middleware/login");

Router.post("/login", auth.CheckUser, loginController.Login);
Router.post("/register", auth.checkRegister, loginController.Register);

module.exports = Router;
