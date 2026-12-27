"use client";

import { useState, type ChangeEvent } from "react";
import toast from "react-hot-toast";
import { Plus, Upload, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import FormField from "@/components/auth/FormField";
import { uploadToImgbb } from "@/lib/imgbb";
import { MAX_IMAGE_MB, MAX_PREVIEWS, isHttpUrl } from "@/lib/product-rules";

interface PreviewImagesFieldProps {
  images: string[];
  onChange: (images: string[]) => void;
  error?: string;
}

export default function PreviewImagesField({ images, onChange, error }: PreviewImagesFieldProps) {
  const [link, setLink] = useState("");
  const [uploading, setUploading] = useState(false);

  const addLink = () => {
    const value = link.trim();
    if (!isHttpUrl(value)) return toast.error("Enter a valid image link");
    if (images.length >= MAX_PREVIEWS) return toast.error(`You can add up to ${MAX_PREVIEWS} preview images`);
    onChange([...images, value]);
    setLink("");
  };

  const handleFiles = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (!files.length) return;

    const slots = MAX_PREVIEWS - images.length;
    if (slots <= 0) return toast.error(`You can add up to ${MAX_PREVIEWS} preview images`);

    setUploading(true);
    const uploaded: string[] = [];
    for (const file of files.slice(0, slots)) {
      if (!file.type.startsWith("image/") || file.size > MAX_IMAGE_MB * 1024 * 1024) {
        toast.error(`${file.name}: choose an image under ${MAX_IMAGE_MB} MB`);
        continue;
      }
      try {
        uploaded.push(await uploadToImgbb(file));
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Upload failed");
      }
    }
    if (uploaded.length) onChange([...images, ...uploaded]);
    setUploading(false);
  };

  return (
    <FormField id="previewLink" label={`Preview images (up to ${MAX_PREVIEWS})`} error={error}>
      <div className="flex gap-2">
        <Input
          id="previewLink"
          value={link}
          onChange={(e) => setLink(e.target.value)}
          placeholder="Paste an image link"
          className="h-11 border-line bg-ink-900"
        />
        <button type="button" onClick={addLink} className="btn-ghost shrink-0 !px-4">
          <Plus size={16} /> Add
        </button>
        <label className="btn-ghost shrink-0 !px-4">
          <Upload size={16} /> {uploading ? "..." : "Upload"}
          <input type="file" accept="image/*" multiple onChange={handleFiles} disabled={uploading} className="hidden" />
        </label>
      </div>

      {images.length > 0 && (
        <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-5">
          {images.map((src, i) => (
            <div key={`${src}-${i}`} className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-line">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={`Preview ${i + 1}`} className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => onChange(images.filter((_, idx) => idx !== i))}
                aria-label="Remove image"
                className="absolute right-1 top-1 grid h-6 w-6 cursor-pointer place-items-center rounded-full bg-ink-950/85 text-white"
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </FormField>
  );
}