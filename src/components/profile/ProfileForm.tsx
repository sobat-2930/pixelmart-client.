"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Upload } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import FormField from "@/components/auth/FormField";
import { authClient } from "@/lib/auth-client";
import { uploadToImgbb } from "@/lib/imgbb";

type SessionUser = typeof authClient.$Infer.Session.user;

const isHttpUrl = (value: string) => {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
};

export default function ProfileForm({ user }: { user: SessionUser }) {
  const router = useRouter();
  const [name, setName] = useState(user.name);
  const [image, setImage] = useState(user.image ?? "");
  const [phone, setPhone] = useState(user.phone ?? "");
  const [bio, setBio] = useState(user.bio ?? "");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024) {
      toast.error("Choose an image smaller than 5 MB");
      return;
    }
    try {
      setUploading(true);
      setImage(await uploadToImgbb(file));
      toast.success("Photo uploaded");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim()) return toast.error("Name is required");
    if (!image.trim() || !isHttpUrl(image.trim())) return toast.error("Enter a valid profile photo link");
    if (phone.trim() && !/^[0-9+\-\s]{7,15}$/.test(phone.trim())) return toast.error("Enter a valid phone number");
    if (bio.length > 300) return toast.error("Bio must be 300 characters or less");

    setSaving(true);
    const { error } = await authClient.updateUser({
      name: name.trim(),
      image: image.trim(),
      phone: phone.trim(),
      bio: bio.trim(),
    });
    setSaving(false);

    if (error) {
      toast.error(error.message || "Could not update profile");
      return;
    }
    toast.success("Profile updated");
    router.refresh();
  };

  const role = (user.role as string | undefined) ?? "buyer";

  return (
    <form onSubmit={handleSubmit} noValidate className="card mx-auto max-w-2xl space-y-5 p-8">
      <div className="flex items-center gap-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image || `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=7c5cff&color=fff`}
          alt={name}
          className="h-20 w-20 rounded-2xl border-2 border-brand-500/40 object-cover"
        />
        <div>
          <p className="font-display text-xl font-bold text-white">{user.name}</p>
          <span className="mt-1 inline-block rounded-full bg-lime-400/10 px-3 py-0.5 text-xs font-semibold capitalize text-lime-400">
            {role}
          </span>
        </div>
      </div>

      <FormField id="name" label="Name">
        <Input id="name" value={name} onChange={(e) => setName(e.target.value)} className="h-11 border-line bg-ink-900" />
      </FormField>

      <FormField id="email" label="Email (cannot be changed)">
        <Input id="email" value={user.email} disabled className="h-11 border-line bg-ink-900 opacity-60" />
      </FormField>

      <FormField id="image" label="Profile image link">
        <div className="flex gap-2">
          <Input id="image" value={image} onChange={(e) => setImage(e.target.value)} className="h-11 border-line bg-ink-900" />
          <label className="btn-ghost shrink-0 !px-4">
            <Upload size={16} /> {uploading ? "..." : "Upload"}
            <input type="file" accept="image/*" onChange={handleFile} disabled={uploading} className="hidden" />
          </label>
        </div>
      </FormField>

      <FormField id="phone" label="Phone">
        <Input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+8801XXXXXXXXX" className="h-11 border-line bg-ink-900" />
      </FormField>

      <FormField id="bio" label="Bio">
        <Textarea id="bio" rows={4} value={bio} onChange={(e) => setBio(e.target.value)} className="border-line bg-ink-900" />
      </FormField>

      <button type="submit" disabled={saving || uploading} className="btn-primary w-full !py-3">
        {saving ? "Saving..." : "Save changes"}
      </button>
    </form>
  );
}