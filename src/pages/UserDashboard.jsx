import React, { useEffect, useState } from "react";
import api from "../api";

export default function UserDashboard() {
  const [apps, setApps] = useState([]);

  useEffect(() => {
    api.get("/api/applications/me").then(r => setApps(r.data)).catch(()=>setApps([]));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-3">My Applications</h1>
      <div className="space-y-3">
        {apps.length === 0 && <p>No applications yet.</p>}
        {apps.map(a => (
          <div key={a._id} className="bg-white p-3 rounded shadow flex justify-between">
            <div>
              <div className="font-semibold">{a.pet?.name}</div>
              <div className="text-sm text-gray-600">{a.pet?.breed} — {a.message}</div>
            </div>
            <div className="text-right">
              <div className={a.status === "Pending" ? "text-yellow-600" : a.status === "Approved" ? "text-green-600" : "text-red-600"}>{a.status}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
