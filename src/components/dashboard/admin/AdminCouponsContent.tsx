"use client";

import { useState } from "react";
import CouponForm from "./CouponForm";
import CouponsTable from "./CouponsTable";

export default function AdminCouponsContent() {
  const [page, setPage] = useState(1);
  const [version, setVersion] = useState(0);

  return (
    <div className="space-y-6">
      <CouponForm
        onCreated={() => {
          setPage(1);
          setVersion((v) => v + 1);
        }}
      />
      <CouponsTable key={`${page}-${version}`} page={page} onPage={setPage} />
    </div>
  );
}