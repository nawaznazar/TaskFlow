import React, { useEffect, useState } from "react";
import { api } from "../api";
import TaskItem from "../components/TaskItem.jsx";
import TaskForm from "../components/TaskForm.jsx";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [query, setQuery] = useState("");

  const fetchTasks = async () => {
    const { data } = await api.get("/api/tasks");
    setTasks(data);
  };

  useEffect(() => { fetchTasks(); }, []);

  const filtered = tasks.filter(t => 
    t.title.toLowerCase().includes(query.toLowerCase()) || 
    (t.description || "").toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="grid">
      <div className="card">
        <div className="card-header">
          <h2>Your Tasks</h2>
          <input className="search" placeholder="Search..." value={query} onChange={(e)=>setQuery(e.target.value)} />
        </div>
        <div className="list">
          {filtered.map(task => (
            <TaskItem key={task._id} task={task} onChanged={fetchTasks} />
          ))}
          {filtered.length === 0 && <p className="muted">No tasks yet.</p>}
        </div>
      </div>
      <TaskForm onCreated={fetchTasks} />
    </div>
  );
}
