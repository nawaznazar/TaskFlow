import React, { useState } from "react";
import { api } from "../api";

export default function TaskItem({ task, onChanged }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    title: task.title,
    description: task.description || "",
    status: task.status,
    dueDate: task.dueDate ? task.dueDate.slice(0,10) : ""
  });

  const save = async () => {
    await api.put(`/api/tasks/${task._id}`, form);
    setEditing(false);
    onChanged();
  };

  const remove = async () => {
    if (!confirm("Delete this task?")) return;
    await api.delete(`/api/tasks/${task._id}`);
    onChanged();
  };

  if (editing) {
    return (
      <div className="task editing">
        <input value={form.title} onChange={(e)=>setForm({...form, title: e.target.value})} />
        <textarea value={form.description} onChange={(e)=>setForm({...form, description: e.target.value})} />
        <div className="row">
          <select value={form.status} onChange={(e)=>setForm({...form, status: e.target.value})}>
            <option value="todo">To Do</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>
          <input type="date" value={form.dueDate} onChange={(e)=>setForm({...form, dueDate: e.target.value})} />
        </div>
        <div className="row end">
          <button className="btn ghost" onClick={()=>setEditing(false)}>Cancel</button>
          <button className="btn" onClick={save}>Save</button>
        </div>
      </div>
    );
  }

  return (
    <div className={`task ${task.status}`}>
      <div className="task-title">
        <h3>{task.title}</h3>
        {task.dueDate && <span className="chip">Due {new Date(task.dueDate).toLocaleDateString()}</span>}
      </div>
      {task.description && <p className="muted">{task.description}</p>}
      <div className="row">
        <span className={`status ${task.status}`}>{task.status.replace("-", " ")}</span>
        <div className="grow" />
        <button className="btn ghost" onClick={()=>setEditing(true)}>Edit</button>
        <button className="btn danger" onClick={remove}>Delete</button>
      </div>
    </div>
  );
}
