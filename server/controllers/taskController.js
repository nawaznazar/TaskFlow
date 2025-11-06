import Task from "../models/Task.js";

export const getTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (e) { next(e); }
};

export const createTask = async (req, res, next) => {
  try {
    const { title, description, status, dueDate } = req.body;
    const task = await Task.create({
      user: req.user.id,
      title,
      description,
      status: status || "todo",
      dueDate: dueDate ? new Date(dueDate) : null
    });
    res.status(201).json(task);
  } catch (e) { next(e); }
};

export const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updated = await Task.findOneAndUpdate(
      { _id: id, user: req.user.id },
      req.body,
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Task not found" });
    res.json(updated);
  } catch (e) { next(e); }
};

export const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const removed = await Task.findOneAndDelete({ _id: id, user: req.user.id });
    if (!removed) return res.status(404).json({ message: "Task not found" });
    res.json({ message: "Task deleted" });
  } catch (e) { next(e); }
};
