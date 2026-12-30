"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, LayoutDashboard, LogOut, ChevronDown, ShoppingCart, UserRound } from "lucide-react";
import toast from "react-hot-toast";
import Logo from "./Logo";
import { authClient } from "@/lib/auth-client";
import { useCart } from "@/context/CartContext";
import type { Role } from "@/types";
import { clearAuthToken } from "@/lib/auth-fetch";

const links = [
  { href: "/", label: "Home" },
  { href: "/explore", label: "Explore Products" },
  { href: "/become-seller", label: "Become a Seller" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { count } = useCart();
  const { data: session, isPending, error } = authClient.useSession();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);

  const user = session?.user;
  const role = (user?.role as Role | undefined) ?? "buyer";

  const handleLogout = async () => {
    await authClient.signOut();
        clearAuthToken();
    toast.success("Logged out successfully");
    setMenu(false);
    setOpen(false);
    router.push("/");
    router.refresh();
  };

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  const cartLink = (
    <Link
      href="/cart"
      aria-label="Cart"
      className="relative grid h-10 w-10 place-items-center rounded-xl border border-line text-white transition hover:border-brand-500/60"
    >
      <ShoppingCart size={18} />
      {count > 0 && (
        <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-lime-400 px-1 text-[11px] font-bold text-ink-950">
          {count}
        </span>
      )}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-ink-950/75 backdrop-blur-xl">
      <nav className="container-x flex h-[72px] items-center justify-between">
        <Logo />

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`relative rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  isActive(l.href) ? "text-white" : "text-soft hover:text-white"
                }`}
              >
                {l.label}
                {isActive(l.href) && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-lime-400"
                  />
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          {cartLink}
          {isPending && !error ? (
            <div className="h-10 w-28 animate-pulse rounded-xl bg-ink-700" />
          ) : user ? (
            <div className="relative">
              <button
                onClick={() => setMenu((v) => !v)}
                className="flex cursor-pointer items-center gap-2 rounded-xl border border-line bg-ink-800 py-1.5 pl-1.5 pr-3 transition hover:border-brand-500/60"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={
                    user.image ||
                    `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=7c5cff&color=fff`
                  }
                  alt={user.name}
                  className="h-8 w-8 rounded-lg object-cover"
                />
                <span className="max-w-[110px] truncate text-sm font-medium">{user.name}</span>
                <ChevronDown size={14} className="text-soft" />
              </button>

              <AnimatePresence>
                {menu && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="card absolute right-0 mt-2 w-56 p-2 shadow-2xl"
                  >
                    <div className="border-b border-line px-3 pb-2 pt-1">
                      <p className="truncate text-sm font-semibold text-white">{user.name}</p>
                      <p className="truncate text-xs capitalize text-lime-400">{role}</p>
                    </div>
                    <Link
                      href={`/dashboard/${role}`}
                      onClick={() => setMenu(false)}
                      className="mt-1 flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-soft hover:bg-ink-700 hover:text-white"
                    >
                      <LayoutDashboard size={16} /> Dashboard
                    </Link>
                    <Link
                      href="/profile"
                      onClick={() => setMenu(false)}
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-soft hover:bg-ink-700 hover:text-white"
                    >
                      <UserRound size={16} /> Profile
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-400 hover:bg-red-500/10"
                    >
                      <LogOut size={16} /> Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <>
              <Link href="/login" className="btn-ghost">Login</Link>
              <Link href="/register" className="btn-primary">Register</Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          {cartLink}
          <button
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-xl border border-line text-white"
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-line bg-ink-900 lg:hidden"
          >
            <div className="container-x flex flex-col gap-1 py-4">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive(l.href) ? "bg-brand-500/15 text-white" : "text-soft"
                  }`}
                >
                  {l.label}
                </Link>
              ))}
              <div className="mt-3 flex flex-col gap-2">
                {user ? (
                  <>
                    <Link href={`/dashboard/${role}`} onClick={() => setOpen(false)} className="btn-primary">
                      Dashboard
                    </Link>
                    <Link href="/profile" onClick={() => setOpen(false)} className="btn-ghost">
                      Profile
                    </Link>
                    <button onClick={handleLogout} className="btn-ghost">Logout</button>
                  </>
                ) : (
                  <>
                    <Link href="/login" onClick={() => setOpen(false)} className="btn-ghost">Login</Link>
                    <Link href="/register" onClick={() => setOpen(false)} className="btn-primary">Register</Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}