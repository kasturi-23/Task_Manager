const Task = require("../models/task");
const Login = require("../models/login");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

const createregister = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await Login.find({ username: username });
    if (user.length > 0) {
      return res
        .status(400)
        .json({ success: false, msg: "User already exists" });
    } else {
      const newUser = new Login({
        username: username,
        password: password,
      });
      await newUser.save();
      return res
        .status(201)
        .json({ success: true, msg: "Registration successful" });
    }
  } catch (err) {
    res.status(500).json({ success: false, msg: err.message });
  }
};

const getlogin = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await Login.findOne({ username: username });
    if (!user) {
      return res
        .status(400)
        .json({ success: false, msg: "User does not exist" });
    }
    if (user.password !== password) {
      return res.status(400).json({ success: false, msg: "Invalid password" });
    }

    const token = jwt.sign(
      { id: user._id, username: user.username },
      JWT_SECRET,
      { expiresIn: "1h" },
    );

    return res.status(200).json({
      success: true,
      msg: "Login successful",
      token: token,
      userId: user._id,
      username: user.username,
    });
  } catch (err) {
    res.status(500).json({ success: false, msg: err.message });
  }
};

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ msg: "Access token required" });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ msg: "Invalid or expired token" });
    }
    req.user = user;
    next();
  });
};

const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.user.id });
    res.status(200).json({ tasks });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

const createTask = async (req, res) => {
  try {
    const task = await Task.create({
      ...req.body,
      userId: req.user.id,
    });
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

const getTask = async (req, res) => {
  try {
    const { id: taskID } = req.params;

    if (!mongoose.Types.ObjectId.isValid(taskID)) {
      return res.status(404).json({ msg: `No task with id : ${taskID}` });
    }

    const task = await Task.findOne({ _id: taskID, userId: req.user.id });
    if (!task) {
      return res.status(404).json({ msg: `No task with id : ${taskID}` });
    }
    res.status(200).json({ task });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

const updateTask = async (req, res) => {
  try {
    const { id: taskID } = req.params;

    if (!mongoose.Types.ObjectId.isValid(taskID)) {
      return res.status(404).json({ msg: `No task with id : ${taskID}` });
    }

    const task = await Task.findOneAndUpdate(
      { _id: taskID, userId: req.user.id },
      req.body,
      { new: true, runValidators: true },
    );
    if (!task) {
      return res.status(404).json({ msg: `No task with id : ${taskID}` });
    }
    res.status(200).json({ task });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

const deleteTask = async (req, res) => {
  try {
    const { id: taskID } = req.params;

    if (!mongoose.Types.ObjectId.isValid(taskID)) {
      return res.status(404).json({ msg: `No task with id : ${taskID}` });
    }

    const task = await Task.findOneAndDelete({
      _id: taskID,
      userId: req.user.id,
    });
    if (!task) {
      return res.status(404).json({ msg: `No task with id : ${taskID}` });
    }
    res.status(200).json({ task });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

module.exports = {
  createregister,
  getlogin,
  getAllTasks,
  createTask,
  getTask,
  updateTask,
  deleteTask,
  authMiddleware,
};
