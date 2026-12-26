
const express = require("express");
const Router = express.Router();
const loginController = require("../controller/login");
const auth = require("../middleware/login");

/**
 * @swagger
 * tags:
 *   name: Authentication
 *   description: User registration and login
 */

/**
 * @swagger
 * /login:
 *   post:
 *     summary: Login to an existing account
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *                 example: mohammad
 *               password:
 *                 type: string
 *                 example: password123
 *     responses:
 *       200:
 *         description: Login successful. Returns a JWT token.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                   example: user Logged in
 *                 token:
 *                   type: string
 *                   example: your_jwt_token
 *       400:
 *         description: Missing required fields
 *       401:
 *         description: Incorrect username or password
 */
Router.post("/login", auth.CheckUser, loginController.Login);

/**
 * @swagger
 * /register:
 *   post:
 *     summary: Register a new account
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - email
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *                 example: mohammad
 *               email:
 *                 type: string
 *                 example: mohammad@example.com
 *               password:
 *                 type: string
 *                 example: password123
 *     responses:
 *       200:
 *         description: Account created successfully. Returns a JWT token.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                   example: user Created
 *                 token:
 *                   type: string
 *                   example: your_jwt_token
 *       400:
 *         description: Missing required fields
 *       409:
 *         description: Username or email already exists
 */
Router.post("/register", auth.checkRegister, loginController.Register);

module.exports = Router;
