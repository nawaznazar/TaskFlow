import React, { useState } from "react";
import { api } from "../api";

export default function TaskForm({ onCreated }) {
  const [form, setForm] = useState({ title: "", description: "", status: "todo", dueDate: "" });
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.title.trim()) return setError("Title is required");
    try {
      await api.post("/api/tasks", form);
      setForm({ title: "", description: "", status: "todo", dueDate: "" });
      onCreated();
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to create task");
    }
  };

  return (
    <div className="card">
      <h2>Add Task</h2>
      <form className="form" onSubmit={submit}>
        <label>Title</label>
        <input value={form.title} onChange={(e)=>setForm({...form, title: e.target.value})} placeholder="e.g., Write report" />
        <label>Description</label>
        <textarea value={form.description} onChange={(e)=>setForm({...form, description: e.target.value})} placeholder="Optional details..." />
        <div className="row">
          <select value={form.status} onChange={(e)=>setForm({...form, status: e.target.value})}>
            <option value="todo">To Do</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>
          <input type="date" value={form.dueDate} onChange={(e)=>setForm({...form, dueDate: e.target.value})} />
        </div>
        {error && <p className="error">{error}</p>}
        <button className="btn" type="submit">Create</button>
      </form>
    </div>
  );
}
