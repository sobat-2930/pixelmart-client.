"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "motion/react";
import { Home, LogOut, Menu, ShieldBan } from "lucide-react";
import toast from "react-hot-toast";
import Logo from "@/components/layout/Logo";
import PageLoader from "@/components/shared/PageLoader";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { authClient } from "@/lib/auth-client";
import { clearAuthToken } from "@/lib/auth-fetch";
import { NAV_BY_ROLE, findActiveItem, isRole, type NavItem } from "@/lib/dashboard-nav";
import type { Role } from "@/types";

interface SidebarProps {
  items: NavItem[];
  activeHref?: string;
  role: Role;
  userName: string;
  pillId: string;
  onNavigate: () => void;
  onLogout: () => void;
}

function SidebarContent({ items, activeHref, role, userName, pillId, onNavigate, onLogout }: SidebarProps) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-[72px] shrink-0 items-center border-b border-line px-5">
        <Logo />
      </div>

      <div className="px-5 pt-5">
        <span className="rounded-full bg-lime-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-lime-400">
          {role} panel
        </span>
      </div>

      <nav className="mt-4 flex-1 space-y-1 overflow-y-auto px-3 pb-4">
        {items.map(({ href, label, icon: Icon }) => {
          const active = href === activeHref;
          return (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              className={`relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                active ? "text-white" : "text-soft hover:bg-ink-700 hover:text-white"
              }`}
            >
              {active && (
                <motion.span
                  layoutId={pillId}
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-brand-500 shadow-[0_8px_24px_-10px_rgba(124,92,255,0.9)]"
                />
              )}
              <Icon size={18} className="relative" />
              <span className="relative">{label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="space-y-1 border-t border-line p-3">
        <p className="truncate px-3 pb-1 text-xs text-soft">Signed in as {userName}</p>
        <Link
          href="/"
          onClick={onNavigate}
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-soft transition hover:bg-ink-700 hover:text-white"
        >
          <Home size={18} /> Back to site
        </Link>
        <button
          onClick={onLogout}
          className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-red-400 transition hover:bg-red-500/10"
        >
          <LogOut size={18} /> Logout
        </button>
      </div>
    </div>
  );
}

export default function DashboardShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();
  const [open, setOpen] = useState(false);

  const user = session?.user;
  const role = (user?.role as Role | undefined) ?? "buyer";
  const blocked = user?.status === "blocked";
  const segment = pathname.split("/")[2];
  const segmentRole = isRole(segment) ? segment : undefined;
  const wrongRole = Boolean(segmentRole) && segmentRole !== role;

  useEffect(() => {
    if (isPending) return;
    if (!user) {
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
    } else if (!blocked && wrongRole) {
      router.replace("/unauthorized");
    }
  }, [isPending, user, blocked, wrongRole, pathname, router]);

  const handleLogout = async () => {
    await authClient.signOut();
    clearAuthToken();
    toast.success("Logged out successfully");
    router.push("/");
    router.refresh();
  };

  if (isPending || !user) return <PageLoader />;

  if (blocked) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-5 bg-ink-950 px-4 text-center">
        <div className="grid h-16 w-16 place-items-center rounded-2xl bg-red-500/10 text-red-400">
          <ShieldBan size={32} />
        </div>
        <h1 className="heading-lg">Your account is blocked</h1>
        <p className="max-w-md text-soft">
          An administrator has blocked this account. You cannot buy, sell or use dashboard features until it is
          unblocked. Contact support@pixelmart.com for help.
        </p>
        <button onClick={handleLogout} className="btn-primary">Logout</button>
      </div>
    );
  }

  if (wrongRole) return <PageLoader />;

  const items = NAV_BY_ROLE[role];
  const active = findActiveItem(items, pathname);

  const base = {
    items,
    activeHref: active?.href,
    role,
    userName: user.name,
    onNavigate: () => setOpen(false),
    onLogout: handleLogout,
  };

  return (
    <div className="min-h-screen bg-ink-950">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-line bg-ink-900 lg:block">
        <SidebarContent {...base} pillId="sidebar-pill-desktop" />
      </aside>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" aria-describedby={undefined} className="w-72 border-line bg-ink-900 p-0">
          <SheetTitle className="sr-only">Dashboard navigation</SheetTitle>
          <SidebarContent {...base} pillId="sidebar-pill-mobile" />
        </SheetContent>
      </Sheet>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between gap-4 border-b border-line bg-ink-950/80 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-xl border border-line text-white lg:hidden"
            >
              <Menu size={20} />
            </button>
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-widest text-soft">{role} dashboard</p>
              <h1 className="truncate font-display text-xl font-bold text-white">
                {active?.label ?? "Dashboard"}
              </h1>
            </div>
          </div>

          <Link
            href={`/dashboard/${role}/profile`}
            className="flex shrink-0 items-center gap-3 rounded-xl border border-line bg-ink-800 py-1.5 pl-1.5 pr-3 transition hover:border-brand-500/60"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={
                user.image ||
                `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=7c5cff&color=fff`
              }
              alt={user.name}
              className="h-9 w-9 rounded-lg object-cover"
            />
            <div className="hidden text-left sm:block">
              <p className="max-w-[140px] truncate text-sm font-semibold text-white">{user.name}</p>
              <p className="text-xs capitalize text-lime-400">{role}</p>
            </div>
          </Link>
        </header>

        <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</main>
      </div>
    </div>
  );
}