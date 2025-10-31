// import React, { useEffect, useState } from "react";
// import api from "../api";

// export default function ManageApplications() {
//   const [apps, setApps] = useState([]);

//   const load = async () => {
//     const r = await api.get("/api/applications");
//     setApps(r.data);
//   };

//   useEffect(()=>{ load(); }, []);

//   const change = async (id, status) => {
//     await api.patch(`/api/applications/${id}/status`, { status });
//     load();
//   };

//   return (
//     <div>
//       <h1 className="text-2xl font-bold mb-3">Applications</h1>
//       <div className="space-y-3">
//         {apps.map(a => (
//           <div key={a._id} className="bg-white p-3 rounded shadow flex justify-between">
//             <div>
//               <div className="font-semibold">{a.pet?.name} — {a.user?.name}</div>
//               <div className="text-sm text-gray-600">{a.message}</div>
//             </div>
//             <div className="flex flex-col items-end gap-2">
//               <div className={a.status==="Pending"?"text-yellow-600":a.status==="Approved"?"text-green-600":"text-red-600"}>{a.status}</div>
//               <div className="flex gap-1">
//                 <button onClick={()=>change(a._id, "approved")} className="px-2 py-1 border rounded">Approve</button>
//                 <button onClick={()=>change(a._id, "rejected")} className="px-2 py-1 border rounded">Reject</button>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
import React, { useEffect, useState } from "react";
import api from "../api";

export default function ManageApplications() {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);

  const load = async () => {
    try {
      setLoading(true);
      const r = await api.get("/api/applications");
      // Handle both array or { data: [] } depending on backend
      setApps(Array.isArray(r.data) ? r.data : r.data.data || []);
    } catch (err) {
      console.error("Failed to load applications:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const change = async (id, status) => {
    try {
      setUpdatingId(id);
      const res = await api.patch(`/api/applications/${id}/status`, { status });
      const updated = res.data.app || res.data;

      // Update state instantly instead of full reload
      setApps(prev =>
        prev.map(a =>
          a._id === id ? { ...a, status: updated.status || status } : a
        )
      );
    } catch (err) {
      console.error("Failed to update status:", err);
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-3">Applications</h1>

      {loading ? (
        <p>Loading applications...</p>
      ) : (
        <div className="space-y-3">
          {apps.length === 0 ? (
            <p>No applications found.</p>
          ) : (
            apps.map((a) => (
              <div
                key={a._id}
                className="bg-white p-3 rounded shadow flex justify-between items-center"
              >
                <div>
                  <div className="font-semibold">
                    {a.pet?.name || "Unknown Pet"} — {a.user?.name || "Unknown User"}
                  </div>
                  <div className="text-sm text-gray-600">{a.message}</div>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <div
                    className={
                      a.status === "applied"
                        ? "text-yellow-600"
                        : a.status === "approved"
                        ? "text-green-600"
                        : "text-red-600"
                    }
                  >
                    {a.status?.toUpperCase()}
                  </div>

                  <div className="flex gap-1">
                    <button
                      onClick={() => change(a._id, "approved")}
                      disabled={updatingId === a._id}
                      className="px-2 py-1 border rounded hover:bg-green-50 disabled:opacity-50"
                    >
                      {updatingId === a._id ? "..." : "Approve"}
                    </button>
                    <button
                      onClick={() => change(a._id, "rejected")}
                      disabled={updatingId === a._id}
                      className="px-2 py-1 border rounded hover:bg-red-50 disabled:opacity-50"
                    >
                      {updatingId === a._id ? "..." : "Reject"}
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

