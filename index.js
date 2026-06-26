require("dotenv").config();
const express = require("express");
const taskRoutes = require("./routes/tasksRoutes");
const errorHandler = require("./middleware/errorHandler");
const pool = require("./config/db");

const app = express();

app.use(express.json());
app.use("/tasks", taskRoutes);
app.use(errorHandler);

const PORT = 3000;

pool
  .query("SELECT NOW()")
  .then(() => {
    console.log("Database Connected Successfully!");
  })
  .catch((err) => {
    console.log("Database Connection Failed");
    console.log(err.message);
  });

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
