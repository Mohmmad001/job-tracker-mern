const wrapper = require("express-async-handler");
const Jobs = require("../model/jobs");

// get all jobs
const GetJobs = wrapper(async (req, res) => {
  const jobs = await Jobs.find({ createdBy: req.user.userID });

  if (jobs.length === 0) {
    return res.status(200).json([]);
  }

  res.status(200).json(jobs);
});

// get single job
const GetOneJob = wrapper(async (req, res, next) => {
  const { id: jobID } = req.params;

  const job = await Jobs.findOne({
    createdBy: req.user.userID,
    _id: jobID,
  });

  if (!job) {
    return res.status(404).json({ msg: "No job found" });
  }

  res.status(200).json(job);
});

// post new job
const PostJob = wrapper(async (req, res, next) => {
  const { company, position } = req.body;

  if (!company || !position) {
    return next("Please fill all fields");
  }

  const job = await Jobs.create({
    company,
    position,
    createdBy: req.user.userID,
  });

  res.status(201).json(job);
});

// update job
const PatchJob = wrapper(async (req, res, next) => {
  const { company, position, status } = req.body;
  const { id: jobID } = req.params;

  if (!company || !position || !status) {
    return next("Please fill all fields");
  }

  const job = await Jobs.findOneAndUpdate(
    {
      _id: jobID,
      createdBy: req.user.userID,
    },
    {
      company,
      position,
      status,
    },
    {
      new: true,
      runValidators: true,
    },
  );

  if (!job) {
    return next("can not find jobs to update!");
  }

  res.status(200).json(job);
});

// delete job
const DeleteJob = wrapper(async (req, res, next) => {
  const { id: jobID } = req.params;

  const job = await Jobs.findOneAndDelete({
    _id: jobID,
    createdBy: req.user.userID,
  });

  if (!job) {
    return next("can not find job to delete");
  }

  res.status(200).json({
    msg: "Job deleted successfully",
    job,
  });
});

module.exports = { GetJobs, GetOneJob, PostJob, PatchJob, DeleteJob };
