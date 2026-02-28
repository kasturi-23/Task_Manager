const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, "must provide name"],
      trim: true,
      maxlength: [30, "name can not be more than 30 characters"],
    },
    password: {
      type: String,
      required: [true, "must provide password"],
      trim: true,
      maxlength: [30, "password can not be more than 30 characters"],
    },
  },
  {
    collection: "login",
  },
);

module.exports = mongoose.model("login", TaskSchema);
