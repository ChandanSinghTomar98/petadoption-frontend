import React from "react";
import { Link } from "react-router-dom";

export default function PetCard({ pet }) {
  return (
    <div className="bg-white rounded-lg shadow p-3 flex flex-col">
      <img src={`http://localhost:5000${pet.photos}`} alt={pet.name} className="w-full h-40 object-cover rounded" />
      <div className="mt-2 flex-1">
        <h3 className="text-lg font-semibold">{pet.name}</h3>
        <p className="text-sm text-gray-600">{pet.species} • {pet.age}</p>
        <p className="text-xs mt-1">
          Status: <span className={pet.status === "Available" ? "text-green-600" : "text-red-600"}>{pet.status}</span>
        </p>
      </div>
      <div className="mt-3">
        <Link to={`/pet/${pet._id}`} className="text-blue-600">View</Link>
      </div>
    </div>
  );
}
