"use client";

import { useState } from "react";
import MyProductsTable from "./MyProductsTable";

export default function MyProductsContent() {
  const [page, setPage] = useState(1);
  return <MyProductsTable key={page} page={page} onPage={setPage} />;
}