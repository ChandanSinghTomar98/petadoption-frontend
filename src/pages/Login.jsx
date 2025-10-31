import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("user@demo.com");
  const [password, setPassword] = useState("password");
  const { login } = useAuth();
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      nav("/");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-3">Login</h2>
      <form onSubmit={submit} className="flex flex-col gap-3">
        <input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email" className="border p-2 rounded"/>
        <input value={password} type="password" onChange={(e)=>setPassword(e.target.value)} placeholder="Password" className="border p-2 rounded"/>
        <button className="bg-blue-600 text-white p-2 rounded">Login</button>
      </form>
      <p className="mt-3">No account? <Link to="/register" className="text-blue-600">Register</Link></p>
      <div className="mt-4 text-sm text-gray-600">
        Demo accounts: user@demo.com / password  — admin@demo.com / admin
      </div>
    </div>
  );
}
