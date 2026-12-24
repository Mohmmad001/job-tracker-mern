const express = require("express");
const Router = express.Router();
const jobController = require("../controller/jobs");
const auth = require("../middleware/jwt");

// get jobs
Router.get("/", auth.checkToken, jobController.GetJobs);

// get one jobs
Router.get("/:id", auth.checkToken, jobController.GetOneJob);

// post job
Router.post("/", auth.checkToken, jobController.PostJob);

// update job
Router.patch("/:id", auth.checkToken, jobController.PatchJob);

// delete job
Router.delete("/:id", auth.checkToken, jobController.DeleteJob);

module.exports = Router;
