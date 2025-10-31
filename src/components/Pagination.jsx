import React from "react";

export default function Pagination({ page, pageSize, total, onPage }) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  return (
    <div className="flex gap-2 items-center">
      <button disabled={page<=1} onClick={() => onPage(page-1)} className="px-3 py-1 border rounded disabled:opacity-50">Prev</button>
      <span>Page {page} / {totalPages}</span>
      <button disabled={page>=totalPages} onClick={() => onPage(page+1)} className="px-3 py-1 border rounded disabled:opacity-50">Next</button>
    </div>
  );
}
