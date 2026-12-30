"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import { Check, Link2, Upload, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import FormField from "@/components/auth/FormField";
import PasswordInput from "@/components/auth/PasswordInput";
import GoogleButton from "@/components/auth/GoogleButton";
import AuthShell from "@/components/auth/AuthShell";
import { authClient } from "@/lib/auth-client";
import { uploadToImgbb } from "@/lib/imgbb";
import { safeRedirect } from "@/lib/redirect";

interface Errors {
  name?: string;
  email?: string;
  image?: string;
  password?: string;
}

const isHttpUrl = (value: string) => {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
};

export default function RegisterForm() {

  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [imageMode, setImageMode] = useState<"url" | "upload">("url");
  const [imageUrl, setImageUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);

  const rules = [
    { label: "At least 6 characters", ok: password.length >= 6 },
    { label: "One uppercase letter", ok: /[A-Z]/.test(password) },
    { label: "One lowercase letter", ok: /[a-z]/.test(password) },
  ];

  const validate = () => {
    const next: Errors = {};
    if (!name.trim()) next.name = "Name is required";
    if (!email.trim()) next.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Enter a valid email address";
    if (!imageUrl.trim()) next.image = "Profile photo is required";
    else if (!isHttpUrl(imageUrl.trim())) next.image = "Enter a valid image link";
    if (!password) next.password = "Password is required";
    else if (!rules.every((r) => r.ok)) next.password = "Password does not meet all requirements";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be smaller than 5 MB");
      return;
    }
    try {
      setUploading(true);
      const url = await uploadToImgbb(file);
      setImageUrl(url);
      setErrors((prev) => ({ ...prev, image: undefined }));
      toast.success("Photo uploaded");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) {
      toast.error("Please fix the highlighted fields");
      return;
    }

    setLoading(true);
    const { error } = await authClient.signUp.email({
      name: name.trim(),
      email: email.trim(),
      password,
      image: imageUrl.trim(),
    });

    if (error) {
      // toast.error(error.message || "Registration failed");
      toast.error(error.message || error.statusText || `Registration failed (${error.status})`);
      setLoading(false);
      return;
    }

    await Swal.fire({
      icon: "success",
      title: "Welcome to PixelMart!",
      text: "Your account has been created successfully.",
      background: "#12121f",
      color: "#ececf5",
      confirmButtonColor: "#7c5cff",
      timer: 2200,
      timerProgressBar: true,
    });

   window.location.assign(safeRedirect(redirect, "/dashboard/buyer"));
  };

  return (
    <AuthShell
      title="Create your account"
      subtitle="Join PixelMart as a buyer. You can apply to become a seller later."
      footer={
        <>
          Already have an account?{" "}
          <Link
            href={redirect ? `/login?redirect=${encodeURIComponent(redirect)}` : "/login"}
            className="font-semibold text-lime-400 hover:underline"
          >
            Login
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <FormField id="name" label="Full name" error={errors.name}>
          <Input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            autoComplete="name"
            className="h-11 border-line bg-ink-900 focus-visible:border-brand-500"
          />
        </FormField>

        <FormField id="email" label="Email" error={errors.email}>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            className="h-11 border-line bg-ink-900 focus-visible:border-brand-500"
          />
        </FormField>

        <FormField id="image" label="Profile photo" error={errors.image}>
          <div className="mb-2 flex gap-2">
            <button
              type="button"
              onClick={() => setImageMode("url")}
              className={`flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                imageMode === "url" ? "bg-brand-500 text-white" : "bg-ink-700 text-soft"
              }`}
            >
              <Link2 size={14} /> Image link
            </button>
            <button
              type="button"
              onClick={() => setImageMode("upload")}
              className={`flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                imageMode === "upload" ? "bg-brand-500 text-white" : "bg-ink-700 text-soft"
              }`}
            >
              <Upload size={14} /> Upload
            </button>
          </div>

          
                     {imageMode === "url" ? (
            <Input
              key="image-url"
              id="image"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://example.com/photo.jpg"
              className="h-11 border-line bg-ink-900 focus-visible:border-brand-500"
            />
          ) : (
            <Input
              key="image-file"
              id="image"
              type="file"
              accept="image/*"
              onChange={handleFile}
              disabled={uploading}
              className="h-11 border-line bg-ink-900 file:mr-3 file:text-white"
            />
          )}
          {uploading && <p className="text-xs text-brand-300">Uploading...</p>}
          {imageUrl && isHttpUrl(imageUrl) && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={imageUrl}
              alt="Profile preview"
              className="mt-2 h-16 w-16 rounded-xl border border-line object-cover"
            />
          )}
        </FormField>

        <FormField id="password" label="Password" error={errors.password}>
          <PasswordInput
            id="password"
            value={password}
            onChange={setPassword}
            placeholder="Create a strong password"
            autoComplete="new-password"
          />
          <ul className="mt-2 space-y-1">
            {rules.map((r) => (
              <li
                key={r.label}
                className={`flex items-center gap-2 text-xs ${r.ok ? "text-lime-400" : "text-soft"}`}
              >
                {r.ok ? <Check size={13} /> : <X size={13} />} {r.label}
              </li>
            ))}
          </ul>
        </FormField>

        <button type="submit" disabled={loading || uploading} className="btn-primary w-full">
          {loading ? "Creating account..." : "Register"}
        </button>
      </form>

      <div className="my-5 flex items-center gap-3 text-xs text-soft">
        <span className="h-px flex-1 bg-line" /> OR <span className="h-px flex-1 bg-line" />
      </div>

      <GoogleButton callbackURL={safeRedirect(redirect, "/dashboard")} />
    </AuthShell>
  );
}