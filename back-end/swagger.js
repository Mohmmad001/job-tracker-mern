
const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "TrackMyApply API",
      version: "1.0.0",
      description:
        "REST API documentation for TrackMyApply, a job application tracking system.",
    },
    servers: [
      {
        url: "http://localhost:5000",
        description: "Development server",
      },
      {
        url: "https://job-tracker-mern-u1ay.onrender.com",
        description: "Production server",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
      schemas: {
        Job: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "65a123456789abcdef123456",
            },
            company: {
              type: "string",
              example: "Google",
            },
            position: {
              type: "string",
              example: "Software Engineer Intern",
            },
            status: {
              type: "string",
              enum: ["Pending", "Accepted", "Declined"],
              example: "Pending",
            },
          },
        },
      },
    },
  },
  apis: ["./routes/*.js"],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = {
  swaggerUi,
  swaggerSpec,
};
