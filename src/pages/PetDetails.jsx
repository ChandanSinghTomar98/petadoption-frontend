import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api";
import { useAuth } from "../context/AuthContext";

export default function PetDetails() {
  const { id } = useParams();
  const [pet, setPet] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const nav = useNavigate();

  useEffect(() => {
    api.get(`/api/pets/${id}`).then(r => setPet(r.data)).catch(()=>setPet(null));
  }, [id]);

  const apply = async () => {
    if (!user) return nav("/login");
    try {
      await api.post("/api/applications", { petId: id, message });
      alert("Application submitted");
    } catch (e) {
      if( e.response?.data?.message=="Forbidden - insufficient role")
      alert("Visitors can not apply for adoption ");
    }
  };

  if (!pet) return <p>Pet not found</p>;
  return (
    <div className="bg-white p-4 rounded shadow">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <img src={`http://localhost:5000${pet.photos}`} alt={pet.name} className="w-full h-64 object-cover rounded"/>
        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold">{pet.name}</h2>
          <p className="text-gray-600">{pet.breed} • {pet.species} • {pet.age}</p>
          <p className="mt-4">Status: <strong>{pet.status}</strong></p>
          <div className="mt-4">
            <textarea placeholder="Message (why you'd be a great match)" value={message} onChange={(e)=>setMessage(e.target.value)} className="w-full border p-2 rounded"/>
            <div className="mt-2">
              <button onClick={apply} disabled={pet.status !=="available"} className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50">
                Apply to Adopt
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
