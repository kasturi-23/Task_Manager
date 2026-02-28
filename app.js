require("dotenv").config();
const express = require("express");
const app = express();
const tasks = require("./routes/tasks");
const connectDB = require("./controller/db/connect");
const path = require("path");

//middleware
app.use(express.static("./public"));
app.use(express.json());
//route
app.use("/api/v1/tasks", tasks);

// Serve index.html for root route
app.get("/", (req, res) => {
  res.sendFile(path.resolve(__dirname, "./public/index.html"));
});

app.get("/login", (req, res) => {
  res.sendFile(path.resolve(__dirname, "./public/login.html"));
});

app.get("/register", (req, res) => {
  res.sendFile(path.resolve(__dirname, "./public/register.html"));
});
//app.get('/api/v1/tasks')          -get all the tasks
//app.post('/api/v1/tasks')         -create a new task
//app.get('/api/v1/tasks/:id')      -get a single task
//app.patch('/api/v1/tasks/:id')    -update a task
//app.delete('/api/v1/tasks/:id')   -delete a task

const port = 3000;
const start = async () => {
  try {
    await connectDB(process.env.MONGO_URL);
    app.listen(port, console.log(`Server is running on port ${port}`));
  } catch (error) {
    console.log(error);
  }
};
start();
