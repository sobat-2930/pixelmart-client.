"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { Input } from "@/components/ui/input";
import FormField from "@/components/auth/FormField";
import PasswordInput from "@/components/auth/PasswordInput";
import GoogleButton from "@/components/auth/GoogleButton";
import AuthShell from "@/components/auth/AuthShell";
import { authClient } from "@/lib/auth-client";
import { safeRedirect } from "@/lib/redirect";

export default function LoginForm() {
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const next: { email?: string; password?: string } = {};
    if (!email.trim()) next.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Enter a valid email address";
    if (!password) next.password = "Password is required";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) {
      toast.error("Please fix the highlighted fields");
      return;
    }

    setLoading(true);
    try {
      const { error } = await authClient.signIn.email({ email: email.trim(), password });
      if (error) {
        toast.error(error.message || "Invalid email or password");
        setLoading(false);
        return;
      }

      const session = await authClient.getSession();
      const role = session.data?.user?.role;
      const home = role === "admin" || role === "seller" || role === "buyer" ? `/dashboard/${role}` : "/dashboard";

      toast.success("Welcome back!");
      // Full navigation so the next page reads a fresh session from the cookie.
      window.location.assign(safeRedirect(redirect, home));
    } catch {
      toast.error("Could not reach the server. Please try again.");
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to continue to PixelMart."
      footer={
        <>
          New to PixelMart?{" "}
          <Link
            href={redirect ? `/register?redirect=${encodeURIComponent(redirect)}` : "/register"}
            className="font-semibold text-lime-400 hover:underline"
          >
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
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

        <FormField id="password" label="Password" error={errors.password}>
          <PasswordInput id="password" value={password} onChange={setPassword} />
        </FormField>

        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      <div className="my-5 flex items-center gap-3 text-xs text-soft">
        <span className="h-px flex-1 bg-line" /> OR <span className="h-px flex-1 bg-line" />
      </div>

      <GoogleButton callbackURL={safeRedirect(redirect, "/dashboard")} />
    </AuthShell>
  );
}