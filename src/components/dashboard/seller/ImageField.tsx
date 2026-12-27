"use client";

import { useState, type ChangeEvent } from "react";
import toast from "react-hot-toast";
import { Upload } from "lucide-react";
import { Input } from "@/components/ui/input";
import FormField from "@/components/auth/FormField";
import { uploadToImgbb } from "@/lib/imgbb";
import { MAX_IMAGE_MB, isHttpUrl } from "@/lib/product-rules";

interface ImageFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export default function ImageField({ id, label, value, onChange, error }: ImageFieldProps) {
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) return toast.error("Please select an image file");
    if (file.size > MAX_IMAGE_MB * 1024 * 1024) return toast.error(`Image must be smaller than ${MAX_IMAGE_MB} MB`);

    try {
      setUploading(true);
      onChange(await uploadToImgbb(file));
      toast.success("Image uploaded");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <FormField id={id} label={label} error={error}>
      <div className="flex gap-2">
        <Input
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://i.ibb.co/..."
          className="h-11 border-line bg-ink-900"
        />
        <label className="btn-ghost shrink-0 !px-4">
          <Upload size={16} /> {uploading ? "..." : "Upload"}
          <input type="file" accept="image/*" onChange={handleFile} disabled={uploading} className="hidden" />
        </label>
      </div>
      {value && isHttpUrl(value) && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={value} alt="Preview" className="mt-2 h-24 w-36 rounded-xl border border-line object-cover" />
      )}
    </FormField>
  );
}