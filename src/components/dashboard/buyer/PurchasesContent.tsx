"use client";

import { useState } from "react";
import PurchasesTable from "./PurchasesTable";

export default function PurchasesContent() {
  const [page, setPage] = useState(1);
  return <PurchasesTable key={page} page={page} onPage={setPage} />;
}