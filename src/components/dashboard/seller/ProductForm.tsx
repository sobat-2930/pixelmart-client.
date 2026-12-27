"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FileUp } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import FormField from "@/components/auth/FormField";
import Panel from "@/components/dashboard/Panel";
import ImageField from "./ImageField";
import PreviewImagesField from "./PreviewImagesField";
import { useCategories } from "@/hooks/useCategories";
import { authFetch } from "@/lib/auth-fetch";
import { FILE_TYPES } from "@/lib/explore";
import {
  ALLOWED_EXTENSIONS,
  MAX_FILE_MB,
  MAX_TAGS,
  formatBytes,
  getExtension,
  isHttpUrl,
} from "@/lib/product-rules";
import type { SellerProduct } from "@/types";

interface ProductFormProps {
  mode: "add" | "edit";
  product?: SellerProduct;
}

interface FormState {
  name: string;
  category: string;
  shortDescription: string;
  description: string;
  thumbnail: string;
  previewImages: string[];
  price: string;
  discountPrice: string;
  tags: string;
  fileType: string;
}

type Errors = Partial<Record<keyof FormState | "file", string>>;

const inputClass = "h-11 border-line bg-ink-900";

export default function ProductForm({ mode, product }: ProductFormProps) {
  const router = useRouter();
  const { categories } = useCategories();

  const [form, setForm] = useState<FormState>({
    name: product?.name ?? "",
    category: product?.category ?? "",
    shortDescription: product?.shortDescription ?? "",
    description: product?.description ?? "",
    thumbnail: product?.thumbnail ?? "",
    previewImages: product?.previewImages ?? [],
    price: product ? String(product.price) : "",
    discountPrice: product?.discountPrice ? String(product.discountPrice) : "",
    tags: product?.tags.join(", ") ?? "",
    fileType: product?.fileType ?? "",
  });
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [saving, setSaving] = useState(false);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const fileSize = file ? formatBytes(file.size) : (product?.fileSize ?? "");

  const categoryOptions =
    !form.category || categories.some((c) => c.name === form.category)
      ? categories
      : [{ _id: "current", name: form.category }, ...categories];

  const handleFile = (e: ChangeEvent<HTMLInputElement>) => {
    const picked = e.target.files?.[0];
    e.target.value = "";
    if (!picked) return;

    const ext = getExtension(picked.name);
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      toast.error(`File type .${ext || "?"} is not allowed. Allowed: ${ALLOWED_EXTENSIONS.join(", ")}`);
      return;
    }
    if (picked.size > MAX_FILE_MB * 1024 * 1024) {
      toast.error(`File must be smaller than ${MAX_FILE_MB} MB`);
      return;
    }

    setFile(picked);
    setErrors((prev) => ({ ...prev, file: undefined, fileType: undefined }));
    const detected = ext.toUpperCase();
    if (FILE_TYPES.includes(detected)) setForm((prev) => ({ ...prev, fileType: detected }));
  };

  const parseTags = () =>
    Array.from(new Set(form.tags.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean)));

  const validate = () => {
    const next: Errors = {};
    const price = Number(form.price);
    const discount = form.discountPrice === "" ? undefined : Number(form.discountPrice);
    const tags = parseTags();

    if (form.name.trim().length < 3) next.name = "Product name must be at least 3 characters";
    if (!form.category) next.category = "Select a category";
    if (form.shortDescription.trim().length < 10 || form.shortDescription.trim().length > 200)
      next.shortDescription = "Short description must be 10 to 200 characters";
    if (form.description.trim().length < 50) next.description = "Full description must be at least 50 characters";
    if (!isHttpUrl(form.thumbnail.trim())) next.thumbnail = "Thumbnail image is required";
    if (form.previewImages.length === 0) next.previewImages = "Add at least one preview image";
    if (!form.price || Number.isNaN(price) || price <= 0) next.price = "Enter a valid regular price";
    if (discount !== undefined && (Number.isNaN(discount) || discount <= 0 || discount >= price))
      next.discountPrice = "Discount price must be lower than the regular price";
    if (tags.length === 0) next.tags = "Add at least one tag";
    else if (tags.length > MAX_TAGS) next.tags = `Use up to ${MAX_TAGS} tags`;
    if (!form.fileType) next.fileType = "Select a file type";
    if (mode === "add" && !file) next.file = "Upload the digital product file";
    if (file && form.fileType && getExtension(file.name) !== form.fileType.toLowerCase())
      next.fileType = `Selected file is .${getExtension(file.name)}, but file type is ${form.fileType}`;

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) {
      toast.error("Please fix the highlighted fields");
      return;
    }

    const body = new FormData();
    body.append("name", form.name.trim());
    body.append("category", form.category);
    body.append("shortDescription", form.shortDescription.trim());
    body.append("description", form.description.trim());
    body.append("thumbnail", form.thumbnail.trim());
    body.append("previewImages", JSON.stringify(form.previewImages));
    body.append("price", form.price);
    if (form.discountPrice) body.append("discountPrice", form.discountPrice);
    body.append("tags", JSON.stringify(parseTags()));
    body.append("fileType", form.fileType);
    body.append("fileSize", fileSize);
    if (file) body.append("productFile", file);

    setSaving(true);
    try {
      if (mode === "add") {
        await authFetch("/api/seller/products", { method: "POST", body });
        toast.success("Product submitted for admin approval");
      } else if (product) {
        await authFetch(`/api/seller/products/${product._id}`, { method: "PATCH", body });
        toast.success("Product updated");
      }
      router.push("/dashboard/seller/products");
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save product");
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <Panel title="Basic information">
        <div className="space-y-5">
          <FormField id="name" label="Product name" error={errors.name}>
            <Input id="name" value={form.name} onChange={(e) => set("name", e.target.value)} className={inputClass} />
          </FormField>

          <div className="grid gap-5 sm:grid-cols-2">
            <FormField id="category" label="Category" error={errors.category}>
              <Select value={form.category} onValueChange={(v) => set("category", v)}>
                <SelectTrigger id="category" className="h-11 w-full border-line bg-ink-900">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {categoryOptions.map((c) => (
                    <SelectItem key={c._id} value={c.name}>{c.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormField>

            <FormField id="tags" label="Tags (comma separated)" error={errors.tags}>
              <Input
                id="tags"
                value={form.tags}
                onChange={(e) => set("tags", e.target.value)}
                placeholder="react, dashboard, admin"
                className={inputClass}
              />
            </FormField>
          </div>

          <FormField id="shortDescription" label="Short description" error={errors.shortDescription}>
            <Textarea
              id="shortDescription"
              rows={2}
              value={form.shortDescription}
              onChange={(e) => set("shortDescription", e.target.value)}
              className="border-line bg-ink-900"
            />
          </FormField>

          <FormField id="description" label="Full description" error={errors.description}>
            <Textarea
              id="description"
              rows={7}
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              className="border-line bg-ink-900"
            />
          </FormField>
        </div>
      </Panel>

      <Panel title="Images">
        <div className="space-y-5">
          <ImageField
            id="thumbnail"
            label="Thumbnail image"
            value={form.thumbnail}
            onChange={(v) => set("thumbnail", v)}
            error={errors.thumbnail}
          />
          <PreviewImagesField
            images={form.previewImages}
            onChange={(v) => set("previewImages", v)}
            error={errors.previewImages}
          />
        </div>
      </Panel>

      <Panel title="Pricing">
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField id="price" label="Regular price ($)" error={errors.price}>
            <Input
              id="price"
              type="number"
              min={0}
              step="0.01"
              value={form.price}
              onChange={(e) => set("price", e.target.value)}
              className={inputClass}
            />
          </FormField>
          <FormField id="discountPrice" label="Discount price ($, optional)" error={errors.discountPrice}>
            <Input
              id="discountPrice"
              type="number"
              min={0}
              step="0.01"
              value={form.discountPrice}
              onChange={(e) => set("discountPrice", e.target.value)}
              className={inputClass}
            />
          </FormField>
        </div>
      </Panel>

      <Panel title="Digital product file">
        <div className="space-y-5">
          <FormField id="productFile" label="Product file (stored privately)" error={errors.file}>
            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-line bg-ink-900 px-4 py-4 transition hover:border-brand-500">
              <FileUp size={22} className="text-brand-300" />
              <span className="min-w-0 flex-1 truncate text-sm text-soft">
                {file
                  ? file.name
                  : mode === "edit"
                    ? "Keep the current file, or choose a new one to replace it"
                    : `Choose a file (${ALLOWED_EXTENSIONS.join(", ")}) up to ${MAX_FILE_MB} MB`}
              </span>
              <input id="productFile" type="file" onChange={handleFile} className="hidden" />
            </label>
          </FormField>

          <div className="grid gap-5 sm:grid-cols-2">
            <FormField id="fileType" label="File type" error={errors.fileType}>
              <Select value={form.fileType} onValueChange={(v) => set("fileType", v)}>
                <SelectTrigger id="fileType" className="h-11 w-full border-line bg-ink-900">
                  <SelectValue placeholder="Select file type" />
                </SelectTrigger>
                <SelectContent>
                  {FILE_TYPES.map((t) => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormField>

            <FormField id="fileSize" label="File size (auto detected)">
              <Input id="fileSize" value={fileSize || "Select a file"} disabled className={`${inputClass} opacity-70`} />
            </FormField>
          </div>
        </div>
      </Panel>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-soft">
          {mode === "add"
            ? "New products are saved as Pending until an admin approves them."
            : "Changing important details may send the product back to Pending for re-approval."}
        </p>
        <div className="flex gap-3">
          <button type="button" onClick={() => router.back()} className="btn-ghost">Cancel</button>
          <button type="submit" disabled={saving} className="btn-primary">
            {saving ? "Saving..." : mode === "add" ? "Submit for approval" : "Save changes"}
          </button>
        </div>
      </div>
    </form>
  );
}