"use client";

import { useState } from "react";
import FilterSelect from "./FilterSelect";
import ApplicationsTable from "./ApplicationsTable";

const statusOptions = [
  { value: "all", label: "All statuses" },
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
];

export default function ApplicationsContent() {
  const [status, setStatus] = useState("pending");
  const [page, setPage] = useState(1);

  const qs = new URLSearchParams({ page: String(page), limit: "10" });
  if (status !== "all") qs.set("status", status);
  const query = qs.toString();

  return (
    <div className="space-y-5">
      <FilterSelect value={status} onChange={(v) => { setStatus(v); setPage(1); }} options={statusOptions} label="Status" />
      <ApplicationsTable key={query} query={query} onPage={setPage} />
    </div>
  );
}