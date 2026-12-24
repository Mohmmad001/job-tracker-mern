const mongoose = require("mongoose");

const userConnect = (url) => {
  return mongoose.connect(url);
};

module.exports = userConnect;
