import { Router } from "express";
import Task from "../models/Task.js";
import { auth } from "../middleware/auth.js";

const router = Router();
router.use(auth);

router.get("/", async (req, res) => {
  const tasks = await Task.find({ user: req.userId }).sort({ createdAt: -1 });
  res.json(tasks);
});

router.post("/", async (req, res) => {
  const payload = { ...req.body, user: req.userId };
  const task = await Task.create(payload);
  res.status(201).json(task);
});

router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const task = await Task.findOneAndUpdate({ _id: id, user: req.userId }, req.body, { new: true });
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json(task);
});

router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  const task = await Task.findOneAndDelete({ _id: id, user: req.userId });
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json({ ok: true });
});

export default router;
