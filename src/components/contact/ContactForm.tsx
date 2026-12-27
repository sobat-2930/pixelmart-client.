"use client";

import { useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import FormField from "@/components/auth/FormField";
import { API_URL } from "@/lib/api";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim()) return toast.error("Name is required");
    if (!/^\S+@\S+\.\S+$/.test(email)) return toast.error("Enter a valid email address");
    if (message.trim().length < 10) return toast.error("Message must be at least 10 characters");

    setSending(true);
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), message: message.trim() }),
      });
      if (!res.ok) throw new Error("Could not send your message");
      toast.success("Message sent. We will get back to you soon.");
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong");
    } finally {
      setSending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="card space-y-5 p-8">
      <FormField id="contact-name" label="Your name">
        <Input id="contact-name" value={name} onChange={(e) => setName(e.target.value)} className="h-11 border-line bg-ink-900" />
      </FormField>
      <FormField id="contact-email" label="Email">
        <Input id="contact-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="h-11 border-line bg-ink-900" />
      </FormField>
      <FormField id="contact-message" label="Message">
        <Textarea id="contact-message" rows={6} value={message} onChange={(e) => setMessage(e.target.value)} className="border-line bg-ink-900" />
      </FormField>
      <button type="submit" disabled={sending} className="btn-primary w-full !py-3">
        {sending ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}