require("dotenv").config();

const express = require("express");
const app = express();

const PORT = process.env.PORT || 5000;
const MONGO_URI1 = process.env.MONGO_URI1;

const userConnect = require("./connect/user");

const JobRouter = require("./routes/jobs");
const LoginRouter = require("./routes/login");

const auth = require("./middleware/auth");
const login = require("./middleware/login");

const cors = require("cors");

// Middlewares
app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));

// Initialize routes
app.use("/api/jobs", JobRouter);
app.use("/", LoginRouter);

// error middleware
app.use(auth.notFound);
app.use(login.errorHandler);

// Start the server
const start = async () => {
  try {
    await userConnect(MONGO_URI1);

    app.listen(PORT, () => {
      console.log(`Server is listening on port ${PORT}...`);
    });
  } catch (error) {
    console.log("Database connection failed:", error);
  }
};

start();
