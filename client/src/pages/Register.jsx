import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api";
import { useAuth } from "../context/AuthContext.jsx";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const { data } = await api.post("/api/auth/register", { name, email, password });
      login(data);
      navigate("/");
    } catch (err) {
      setError(err?.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="card auth-card">
      <h1>Create account</h1>
      <p className="muted">Start organizing your day</p>
      <form onSubmit={onSubmit} className="form">
        <label>Name</label>
        <input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Your Name" />
        <label>Email</label>
        <input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="YourEmail@xyz.com" />
        <label>Password</label>
        <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="••••••••" />
        {error && <p className="error">{error}</p>}
        <button className="btn" type="submit">Sign up</button>
      </form>
      <p className="muted">Already have an account? <Link to="/login">Log in</Link></p>
    </div>
  );
}
