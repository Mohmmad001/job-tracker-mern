
require("dotenv").config();

const express = require("express");
const app = express();

const { swaggerUi, swaggerSpec } = require("./swagger");

const PORT = process.env.PORT || 5000;
const MONGO_URI1 = process.env.MONGO_URI1;

// Database connection
const userConnect = require("./connect/user");

// Routes
const JobRouter = require("./routes/jobs");
const LoginRouter = require("./routes/login");

// Middleware
const auth = require("./middleware/auth");
const login = require("./middleware/login");

// Security packages
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const cors = require("cors");

// General middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Security middleware
app.set("trust proxy", 1);

app.use(helmet());

app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Maximum 100 requests per window
    message: "Too many requests, please try again later.",
  }),
);

// Swagger documentation
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Initialize routes
app.use("/api/jobs", JobRouter);
app.use("/", LoginRouter);

// Error handling middleware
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
