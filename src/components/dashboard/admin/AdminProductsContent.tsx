"use client";

import { useState } from "react";
import SearchBox from "./SearchBox";
import FilterSelect from "./FilterSelect";
import AdminProductsTable from "./AdminProductsTable";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";

const statusOptions = [
  { value: "all", label: "All statuses" },
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
  { value: "archived", label: "Archived" },
];

export default function AdminProductsContent() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const debounced = useDebouncedValue(search);

  const qs = new URLSearchParams({ page: String(page), limit: "10" });
  if (debounced.trim()) qs.set("search", debounced.trim());
  if (status !== "all") qs.set("status", status);
  const query = qs.toString();

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <SearchBox value={search} onChange={(v) => { setSearch(v); setPage(1); }} placeholder="Search product or seller" />
        <FilterSelect value={status} onChange={(v) => { setStatus(v); setPage(1); }} options={statusOptions} label="Status" />
      </div>
      <AdminProductsTable key={query} query={query} onPage={setPage} />
    </div>
  );
}