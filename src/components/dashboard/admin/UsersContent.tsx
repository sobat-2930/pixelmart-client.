"use client";

import { useState } from "react";
import SearchBox from "./SearchBox";
import FilterSelect from "./FilterSelect";
import UsersTable from "./UsersTable";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";

const roleOptions = [
  { value: "all", label: "All roles" },
  { value: "buyer", label: "Buyers" },
  { value: "seller", label: "Sellers" },
  { value: "admin", label: "Admins" },
];

const statusOptions = [
  { value: "all", label: "All statuses" },
  { value: "active", label: "Active" },
  { value: "blocked", label: "Blocked" },
];

export default function UsersContent() {
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("all");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const debounced = useDebouncedValue(search);

  const qs = new URLSearchParams({ page: String(page), limit: "10" });
  if (debounced.trim()) qs.set("search", debounced.trim());
  if (role !== "all") qs.set("role", role);
  if (status !== "all") qs.set("status", status);
  const query = qs.toString();

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <SearchBox value={search} onChange={(v) => { setSearch(v); setPage(1); }} placeholder="Search name or email" />
        <FilterSelect value={role} onChange={(v) => { setRole(v); setPage(1); }} options={roleOptions} label="Role" />
        <FilterSelect value={status} onChange={(v) => { setStatus(v); setPage(1); }} options={statusOptions} label="Status" />
      </div>
      <UsersTable key={query} query={query} onPage={setPage} />
    </div>
  );
}