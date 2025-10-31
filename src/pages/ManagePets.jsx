// import React, { useEffect, useState } from "react";
// import api from "../api";

// function PetForm({ onSubmit, initial, onCancel }) {
//   const [form, setForm] = useState(initial || { name:"", breed:"", species:"Dog", age:"Adult", photoUrl:"", status:"Available" });
//   return (
//     <form onSubmit={(e)=>{ e.preventDefault(); onSubmit(form); }}>
//       <div className="grid gap-2">
//         <input value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} placeholder="Name" className="border p-2 rounded"/>
//         {/* <input value={form.breed} onChange={(e)=>setForm({...form,breed:e.target.value})} placeholder="Breed" className="border p-2 rounded"/> */}
//         <select value={form.species} onChange={(e)=>setForm({...form,species:e.target.value})} className="border p-2 rounded">
//           <option>Dog</option><option>Cat</option>
//         </select>
//         {/* <input value={form.age} onChange={(e)=>setForm({...form,age:e.target.value})} placeholder="Age group" className="border p-2 rounded"/> */}
//         <input value={form.photo} 
//         // onChange={(e)=>setForm({...form,photoUrl:e.target.value})} 
//           onChange={(e) => setForm({ ...form, photo: e.target.files[0] })}
//         type="file" placeholder="Photo URL" className="border p-2 rounded"/>
//         <select value={form.status} onChange={(e)=>setForm({...form,status:e.target.value})} className="border p-2 rounded">
//           <option>Available</option><option>Adopted</option>
//         </select>
//         <div className="flex gap-2">
//           <button type="submit" className="bg-blue-600 text-white p-2 rounded">Save</button>
//           <button type="button" onClick={onCancel} className="p-2 border rounded">Cancel</button>
//         </div>
//       </div>
//     </form>
//   );
// }

// export default function ManagePets() {
//   const [pets, setPets] = useState([]);
//   const [editing, setEditing] = useState(null);
//   const [showForm, setShowForm] = useState(false);

//   const load = async () => {
//     const r = await api.get("/pets");
//     setPets(r.data.data);
//   };
//   useEffect(()=>{ load(); }, []);

//   const create = async (payload) => {
//     await api.post("/admin/pets", payload);
//     setShowForm(false);
//     load();
//   };
//   const update = async (payload) => {
//     await api.put(`/admin/pets/${editing._id}`, payload);
//     setEditing(null);
//     setShowForm(false);
//     load();
//   };
//   const remove = async (p) => {
//     if (!confirm("Delete pet?")) return;
//     await api.delete(`/admin/pets/${p._id}`);
//     load();
//   };

//   return (
//     <div>
//       <div className="flex justify-between items-center mb-3">
//         <h1 className="text-2xl font-bold">Manage Pets</h1>
//         <button onClick={()=>{ setEditing(null); setShowForm(true); }} className="bg-green-600 text-white p-2 rounded">Add Pet</button>
//       </div>

//       {showForm && (
//         <div className="bg-white p-3 rounded shadow mb-4">
//           <PetForm initial={editing} onSubmit={editing ? update : create} onCancel={()=>{ setShowForm(false); setEditing(null); }} />
//         </div>
//       )}

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
//         {pets.map(p => (
//           <div key={p._id} className="bg-white p-3 rounded shadow">
//             <img src={p.photoUrl} className="w-full h-40 object-cover rounded" alt=""/>
//             <h3 className="font-semibold mt-2">{p.name}</h3>
//             <p className="text-sm text-gray-600">{p.breed} • {p.age}</p>
//             <div className="flex gap-2 mt-3">
//               <button onClick={()=>{ setEditing(p); setShowForm(true); }} className="px-2 py-1 border rounded">Edit</button>
//               <button onClick={()=>remove(p)} className="px-2 py-1 border rounded">Delete</button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }


import React, { useEffect, useState } from "react";
import api from "../api";

function PetForm({ onSubmit, initial, onCancel }) {
  const [form, setForm] = useState(
    initial || { name: "", species: "Dog", status: "Available" }
  );
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState(initial?.photoUrl || "");

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhoto(file);
      setPreview(URL.createObjectURL(file)); // show preview
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("name", form.name);
    data.append("species", form.species);
    // data.append("status", form.status);
    if (photo) data.append("photos", photo);
    onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid gap-2">
        <input
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Name"
          className="border p-2 rounded"
        />

        <select
          value={form.species}
          onChange={(e) => setForm({ ...form, species: e.target.value })}
          className="border p-2 rounded"
        >
          <option>Dog</option>
          <option>Cat</option>
        </select>

        {/* <select
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
          className="border p-2 rounded"
        >
          <option>Available</option>
          <option>Adopted</option>
        </select> */}

        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="border p-2 rounded"
        />

        {preview && (
          <img
            src={preview}
            alt="Preview"
            className="w-40 h-40 object-cover rounded border"
          />
        )}

        <div className="flex gap-2">
          <button
            type="submit"
            className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
          >
            Save
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="p-2 border rounded hover:bg-gray-100"
          >
            Cancel
          </button>
        </div>
      </div>
    </form>
  );
}

export default function ManagePets() {
  const [pets, setPets] = useState([]);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const load = async () => {
    try {
      const r = await api.get("/api/pets");
  
      setPets(r.data.data);
    } catch (err) {
      console.error("Failed to load pets:", err);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const create = async (formData) => {
    await api.post("/api/pets", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    setShowForm(false);
    load();
  };

  const update = async (formData) => {
   

   const res= await api.put(`/api/pets/${editing._id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    console.log("res",res)
    setEditing(null);
    setShowForm(false);
    load();
  };

  const remove = async (p) => {
    if (!window.confirm("Delete pet?")) return;
    await api.delete(`/api/pets/${p._id}`);
    load();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-3">
        <h1 className="text-2xl font-bold">Manage Pets</h1>
        <button
          onClick={() => {
            setEditing(null);
            setShowForm(true);
          }}
          className="bg-green-600 text-white p-2 rounded hover:bg-green-700"
        >
          Add Pet
        </button>
      </div>

      {showForm && (
        <div className="bg-white p-3 rounded shadow mb-4">
          <PetForm
            initial={editing}
            onSubmit={editing ? update : create}
            onCancel={() => {
              setShowForm(false);
              setEditing(null);
            }}
          />
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {pets.map((p) => (
          <div key={p._id} className="bg-white p-3 rounded shadow">
            <img
              src={`http://localhost:5000${p.photos}`}
              className="w-full h-40 object-cover rounded"
              alt={p.name}
            />
            <h3 className="font-semibold mt-2">{p.name}</h3>
            <p className="text-sm text-gray-600">{p.species}</p>
            <div className="flex gap-2 mt-3">
              <button
                onClick={() => {
                  setEditing(p);
                  setShowForm(true);
                }}
                className="px-2 py-1 border rounded hover:bg-blue-50"
              >
                Edit
              </button>
              <button
                onClick={() => remove(p)}
                className="px-2 py-1 border rounded hover:bg-red-50"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
