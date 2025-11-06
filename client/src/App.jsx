import React from "react";
import { Routes, Route, Navigate, Link } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import { AuthProvider, useAuth } from "./context/AuthContext.jsx";

const Protected = ({ children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

const Navbar = () => {
  const { user, logout } = useAuth();
  return (
    <nav className="nav">
      <Link className="brand" to="/">Task<span>Flow</span></Link>
      <div className="grow" />
      {user ? (
        <>
          <span className="muted">Hi, {user.name}</span>
          <button className="btn ghost" onClick={logout}>Logout</button>
        </>
      ) : (
        <div className="nav-actions">
          <Link className="btn ghost" to="/login">Login</Link>
          <Link className="btn" to="/register">Sign Up</Link>
        </div>
      )}
    </nav>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Protected><Dashboard /></Protected>} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
      <footer className="footer">© {new Date().getFullYear()} TaskFlow By Nawaz</footer>
    </AuthProvider>
  );
}
