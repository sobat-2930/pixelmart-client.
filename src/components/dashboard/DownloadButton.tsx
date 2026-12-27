"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Download } from "lucide-react";
import { authFetch } from "@/lib/auth-fetch";

export default function DownloadButton({ productId }: { productId: string }) {
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    setLoading(true);
    try {
      const data = await authFetch<{ url: string }>(`/api/downloads/${productId}`);
      window.location.href = data.url;
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Download failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button onClick={handleDownload} disabled={loading} className="btn-lime !px-3.5 !py-2 text-xs">
      <Download size={14} /> {loading ? "Preparing..." : "Download"}
    </button>
  );
}