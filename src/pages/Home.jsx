import React, { useEffect, useState } from "react";
import api from "../api";
import PetCard from "../components/PetCard";
import FilterBar from "../components/FilterBar";
import Pagination from "../components/Pagination";

export default function Home() {
  const [filters, setFilters] = useState({ search: "", species: "", age: "", page: 1, pageSize: 6 });
  const [pets, setPets] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const fetch = async () => {

    const query = {
    page: filters.page,
    limit: filters.pageSize,
    q: filters.search,
    species: filters.species || undefined,
    breed: filters.breed || undefined,

  };
    setLoading(true);
    const res = await api.get("http://localhost:5000/api/pets", { params: query  });
    setPets(res.data.data);
    setTotal(res.data.total);
    setLoading(false);
  };

  useEffect(() => { fetch(); }, [filters]);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-3">Available Pets</h1>
      <FilterBar filters={filters} onChange={(f)=>setFilters(f)} />
      {loading ? <p>Loading...</p> : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            {pets?.map(p => <PetCard key={p._id} pet={p} />)}
          </div>
          <div className="mt-4 flex justify-between items-center">
            <p>Total: {total}</p>
            <Pagination page={filters.page} pageSize={filters.pageSize} total={total} onPage={(p)=>setFilters({...filters,page:p})}/>
          </div>
        </>
      )}
    </div>
  );
}
