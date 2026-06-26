const taskService = require("../services/taskService");

exports.createTask = async (req, res, next) => {
  try {
    const { title } = req.body;

    const task = await taskService.createTask(title);

    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

exports.getTasks = async (req, res) => {
  try {
    const tasks = await taskService.getTasks();
    res.json(tasks);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

exports.getTask = async (req, res) => {
  try {
    const id = req.params.id;

    const task = await taskService.getTask(id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    res.json(task);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

exports.updateTask = async (req, res) => {
  try {
    const id = req.params.id;
    const { title } = req.body;

    const task = await taskService.updateTask(id, title);

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    res.json(task);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const id = req.params.id;

    const task = await taskService.deleteTask(id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    res.json({
      message: "Task deleted",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};
