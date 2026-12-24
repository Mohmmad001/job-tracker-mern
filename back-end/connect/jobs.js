const mongoose = require("mongoose");

const jobConnect = (url) => {
  return mongoose.connect(url);
};

module.exports = jobConnect;
