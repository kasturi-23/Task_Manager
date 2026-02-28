const express = require("express");
const router = express.Router();

const {
  createregister,
  getlogin,
  getAllTasks,
  createTask,
  getTask,
  updateTask,
  deleteTask,
} = require("../controller/tasks");

const authenticateToken = require("../controller/auth");

// Public routes
router.route("/register").post(createregister);
router.route("/login").post(getlogin);

// Protected routes - require authentication
router
  .route("/")
  .get(authenticateToken, getAllTasks)
  .post(authenticateToken, createTask);
router
  .route("/:id")
  .get(authenticateToken, getTask)
  .patch(authenticateToken, updateTask)
  .delete(authenticateToken, deleteTask);

module.exports = router;
