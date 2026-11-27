import { createFileRoute, Link, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { CalendarCheck, ExternalLink, FileText, HelpCircle, Inbox, LayoutDashboard, LogOut, Menu, Package, Settings, ShoppingBag, Star, Video, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Loading } from "@/components/common";
import { Logo } from "@/components/site-chrome";
import { useAuth } from "@/lib/auth";
import { isConfigured } from "@/lib/supabase";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin — Imran Autos" }, { name: "robots", content: "noindex" }] }),
  component: AdminLayout,
});

const NAV = [
  { to: "/admin", label: "Dashboard", Icon: LayoutDashboard, exact: true },
  { to: "/admin/products", label: "Products & stock", Icon: Package },
  { to: "/admin/orders", label: "Orders", Icon: ShoppingBag },
  { to: "/admin/bookings", label: "Bookings", Icon: CalendarCheck },
  { to: "/admin/messages", label: "Messages", Icon: Inbox },
  { to: "/admin/posts", label: "News & blog", Icon: FileText },
  { to: "/admin/videos", label: "Videos / vlog", Icon: Video },
  { to: "/admin/faqs", label: "FAQ", Icon: HelpCircle },
  { to: "/admin/reviews", label: "Reviews", Icon: Star },
  { to: "/admin/settings", label: "Shop info & links", Icon: Settings },
];

function AdminLayout() {
  const { loading, user, isAdmin, signOut } = useAuth();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  if (!isConfigured)
    return <Gate>The database isn't connected yet. Follow README.md step 2, then reload.</Gate>;
  if (loading) return <Loading />;
  if (!user)
    return (
      <Gate>
        Please log in with the admin account.
        <Link to="/login" search={{ next: "/admin" }} className="mt-4 block rounded-full bg-ink px-6 py-3 font-semibold text-lime">Log in</Link>
      </Gate>
    );
  if (!isAdmin)
    return (
      <Gate>
        This account ({user.email}) is not an admin. Ask the website manager to make it admin (README.md, step 4).
        <Link to="/" className="mt-4 block underline">Back to the website</Link>
      </Gate>
    );

  const active = (to: string, exact?: boolean) => (exact ? pathname === to || pathname === `${to}/` : pathname.startsWith(to));

  const nav = (
    <nav className="space-y-1">
      {NAV.map(({ to, label, Icon, exact }) => (
        <Link
          key={to}
          to={to}
          onClick={() => setOpen(false)}
          className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold ${active(to, exact) ? "bg-lime text-ink" : "text-cream/75 hover:bg-cream/10"}`}
        >
          <Icon className="h-4 w-4" /> {label}
        </Link>
      ))}
      <a href="/" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-cream/75 hover:bg-cream/10">
        <ExternalLink className="h-4 w-4" /> View website
      </a>
      <button
        type="button"
        onClick={async () => { await signOut(); navigate({ to: "/" }); }}
        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-cream/75 hover:bg-cream/10"
      >
        <LogOut className="h-4 w-4" /> Log out
      </button>
    </nav>
  );

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[250px_1fr]">
      <aside className="hidden bg-ink p-4 text-cream lg:block">
        <div className="mb-6 rounded-xl bg-cream p-2 text-ink"><Logo /></div>
        {nav}
      </aside>
      <div className="flex items-center justify-between bg-ink p-3 text-cream lg:hidden">
        <span className="font-display text-2xl text-lime">Admin</span>
        <button type="button" onClick={() => setOpen((o) => !o)} aria-label="Menu" className="p-2">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && <div className="bg-ink p-3 lg:hidden">{nav}</div>}
      <main className="min-w-0 p-4 sm:p-8">
        <Outlet />
      </main>
    </div>
  );
}

function Gate({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-dvh place-items-center p-6">
      <div className="max-w-sm rounded-3xl border border-border bg-card p-8 text-center">
        <div className="mb-3 font-display text-4xl">Admin</div>
        {children}
      </div>
    </div>
  );
}
