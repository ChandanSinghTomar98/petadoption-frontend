import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const { register } = useAuth();
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await register({ name, email, password });
      nav("/");
    } catch (err) {
      alert(err.response?.data?.message || "Register failed");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-3">Register</h2>
      <form onSubmit={submit} className="flex flex-col gap-3">
        <input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Name" className="border p-2 rounded"/>
        <input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email" className="border p-2 rounded"/>
        <input value={password} type="password" onChange={(e)=>setPassword(e.target.value)} placeholder="Password" className="border p-2 rounded"/>
        <button className="bg-green-600 text-white p-2 rounded">Create account</button>
      </form>
    </div>
  );
}
