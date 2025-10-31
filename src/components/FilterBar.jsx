import React from "react";

export default function FilterBar({ filters, onChange }) {
  return (
    <div className="flex flex-wrap gap-2 items-center">
      <input type="text" name="search" placeholder="Search name " className="border p-2 rounded flex-1"
        value={filters.search || ""} onChange={(e) => onChange({ ...filters, search: e.target.value, page:1 })} />
      <select name="species" value={filters.species || ""} onChange={(e) => onChange({ ...filters, species: e.target.value, page:1 })}
        className="border p-2 rounded">
        <option value="">All species</option>
        <option value="dog">Dog</option>
        <option value="cat">Cat</option>
      </select>
      {/* <select name="age" value={filters.age || ""} onChange={(e) => onChange({ ...filters, age: e.target.value, page:1 })}
        className="border p-2 rounded">
        <option value="">All ages</option>
        <option value="Puppy">Puppy</option>
        <option value="Adult">Adult</option>
        <option value="Kitten">Kitten</option>
      </select> */}
    </div>
  );
}
