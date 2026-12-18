
const Task = require("../models/Task");

// Get all tasks
const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch tasks. Please try again.",
    });
  }
};

// Create a new task

const createTask = async (req, res) => {
  try {
    const { title, description, status, priority, dueDate } = req.body;

    // Validate task title
    if (!title || typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Task title is required.",
      });
    }

    if (title.trim().length < 3) {
      return res.status(400).json({
        success: false,
        message: "Task title must contain at least 3 characters.",
      });
    }

    if (title.trim().length > 100) {
      return res.status(400).json({
        success: false,
        message: "Task title cannot exceed 100 characters.",
      });
    }

    // Validate priority
    if (
      priority &&
      !["Low", "Medium", "High"].includes(priority)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid priority value.",
      });
    }

    // Validate status
    if (
      status &&
      !["Pending", "In Progress", "Completed"].includes(status)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid task status.",
      });
    }

    // Validate due date
    // Strict due date validation
    let dueDateValue = null;

    if (dueDate) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(dueDate)) {
        return res.status(400).json({
          success: false,
          message: "Please enter a valid due date in YYYY-MM-DD format.",
        });
      }

      const [year, month, day] = dueDate.split("-").map(Number);
      const parsed = new Date(Date.UTC(year, month - 1, day));

      const isValidCalendarDate =
        !isNaN(parsed.getTime()) &&
        parsed.getUTCFullYear() === year &&
        parsed.getUTCMonth() === month - 1 &&
        parsed.getUTCDate() === day;

      if (!isValidCalendarDate) {
        return res.status(400).json({
          success: false,
          message: "Please enter a valid due date.",
        });
      }

      dueDateValue = parsed;
    }

    const task = await Task.create({
      title: title.trim(),
      description: description || "",
      status,
      priority,
      dueDate: dueDateValue,
    });

    res.status(201).json({
      success: true,
      message: "Task created successfully.",
      data: task,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to create task. Please try again.",
    });
  }
};


// Update a task

const updateTask = async (req, res) => {
  try {
    const { title, description, status, priority, dueDate } = req.body;

    if (title !== undefined) {
      if (typeof title !== "string" || !title.trim()) {
        return res.status(400).json({
          success: false,
          message: "Task title is required.",
        });
      }

      if (title.trim().length < 3 || title.trim().length > 100) {
        return res.status(400).json({
          success: false,
          message: "Task title must be between 3 and 100 characters.",
        });
      }
    }

    if (
      priority !== undefined &&
      !["Low", "Medium", "High"].includes(priority)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid priority value.",
      });
    }

    if (
      status !== undefined &&
      !["Pending", "In Progress", "Completed"].includes(status)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid task status.",
      });
    }

    // Strict due date validation
    let dueDateValue = null;

    if (dueDate) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(dueDate)) {
        return res.status(400).json({
          success: false,
          message: "Please enter a valid due date in YYYY-MM-DD format.",
        });
      }

      const [year, month, day] = dueDate.split("-").map(Number);
      const parsed = new Date(Date.UTC(year, month - 1, day));

      const isValidCalendarDate =
        !isNaN(parsed.getTime()) &&
        parsed.getUTCFullYear() === year &&
        parsed.getUTCMonth() === month - 1 &&
        parsed.getUTCDate() === day;

      if (!isValidCalendarDate) {
        return res.status(400).json({
          success: false,
          message: "Please enter a valid due date.",
        });
      }

      dueDateValue = parsed;
    }

    const updateData = {};

    if (title !== undefined) updateData.title = title.trim();
    if (description !== undefined) updateData.description = description;
    if (status !== undefined) updateData.status = status;
    if (priority !== undefined) updateData.priority = priority;
    if (dueDate !== undefined) updateData.dueDate = dueDateValue;

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Task updated successfully.",
      data: task,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to update task. Please try again.",
    });
  }
};


// Delete a task
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Task deleted successfully.",
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to delete task. Please try again.",
    });
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
};
