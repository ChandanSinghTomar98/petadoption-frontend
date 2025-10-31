import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  return (
    <nav className="bg-white shadow p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="font-bold text-xl">PetAdopt</Link>
        <div className="flex items-center gap-4">
          <Link to="/" className="hidden md:inline">Home</Link>
          {!user && (
            <>
              <Link to="/login" className="btn">Login</Link>
              <Link to="/register" className="btn-outline">Register</Link>
            </>
          )}
          {user && user.role === "user" && (
            <>
              <Link to="/dashboard" className="btn">My Applications</Link>
              <button onClick={() => { logout(); nav("/"); }} className="btn-outline">Logout</button>
            </>
          )}
          {user && user.role === "admin" && (
            <>
              <Link to="/admin" className="btn">Admin</Link>
              <button onClick={() => { logout(); nav("/"); }} className="btn-outline">Logout</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
