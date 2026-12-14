"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, UtensilsCrossed, PlusCircle, ClipboardList, Crown, Settings, Users, ShieldCheck, Receipt, Pizza, Loader2, Menu, X } from "lucide-react";
import { useSession } from "@/lib/auth-client";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";

const LINKS = {
  customer: [
    ["/dashboard/customer", LayoutDashboard, "Overview"], ["/dashboard/customer/orders", ClipboardList, "My Orders"],
  ],
  vendor: [
    ["/dashboard/vendor", LayoutDashboard, "Overview"], ["/dashboard/vendor/items", UtensilsCrossed, "My Menu Items"],
    ["/dashboard/vendor/items/new", PlusCircle, "Add Menu Item"], ["/dashboard/vendor/orders", ClipboardList, "Customer Orders"],
    ["/dashboard/vendor/subscription", Crown, "Subscription"],
  ],
  admin: [
    ["/dashboard/admin", LayoutDashboard, "Overview"], ["/dashboard/admin/users", Users, "Manage Users"],
    ["/dashboard/admin/items", UtensilsCrossed, "Manage Menu Items"], ["/dashboard/admin/transactions", Receipt, "Transactions"],
  ],
};
const home = (role) => role === "admin" ? "/dashboard/admin" : role === "vendor" ? "/dashboard/vendor" : "/dashboard/customer";

export default function DashboardLayout({ children }) {
  const { data: session, isPending } = useSession();
  const [profile, setProfile] = useState(null); const [checked, setChecked] = useState(false); const [open, setOpen] = useState(false);
  const router = useRouter(); const pathname = usePathname();

  useEffect(() => {
    if (isPending) return;
    if (!session) { router.replace(`/sign-in?redirect=${encodeURIComponent(pathname)}`); return; }
    api("/api/profile/me").then((me) => {
      setProfile(me);
      const seg = pathname.split("/")[2]; // customer|vendor|admin|profile
      if (seg && ["customer", "vendor", "admin"].includes(seg) && seg !== me.role) router.replace(home(me.role));
      setChecked(true);
    }).catch(() => router.replace("/sign-in"));
  }, [session, isPending, pathname]); // eslint-disable-line

  if (isPending || !checked || !profile) return <div className="py-32 grid place-items-center"><Loader2 className="animate-spin text-[#C1272D]" size={36} /></div>;

  const links = [...(LINKS[profile.role] || LINKS.customer), ["/dashboard/profile", Settings, "Profile Settings"]];
  const Sidebar = (
    <div className="flex flex-col gap-1 p-4">
      <div className="flex items-center gap-2 px-2 pb-4 font-[family-name:var(--font-fraunces)] font-black text-xl text-[#C1272D]"><span className="h-9 w-9 grid place-items-center rounded-full bg-[#C1272D] text-white"><Pizza size={18} /></span>PizzaHub</div>
      <p className="px-3 text-xs font-bold uppercase tracking-wide opacity-60 capitalize">{profile.role} dashboard</p>
      {links.map(([href, Icon, label]) => (
        <Link key={href} href={href} onClick={() => setOpen(false)} className={cn("flex items-center gap-3 rounded-xl px-3 py-2.5 font-semibold text-sm hover:bg-[#C1272D]/10", pathname === href && "bg-[#C1272D] text-white hover:bg-[#C1272D]")}>
          <Icon size={17} />{label}{label === "Subscription" && profile.subscriptionPlan === "premium" && <span className="ml-auto text-[10px] bg-[#F2A81D] text-[#2B1710] rounded-full px-2 py-0.5 font-black">PREMIUM</span>}
        </Link>
      ))}
      <div className="mt-auto pt-6 px-3 text-xs opacity-60 hidden lg:block"><ShieldCheck size={14} className="inline mr-1" />Role access is verified on the server for every API request.</div>
    </div>
  );
  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <button className="lg:hidden mb-4 inline-flex items-center gap-2 rounded-full border-2 border-[#2B1710]/15 px-4 py-2 font-semibold text-sm" onClick={() => setOpen(!open)}>{open ? <X size={16} /> : <Menu size={16} />} Dashboard menu</button>
      <div className="grid lg:grid-cols-[260px_1fr] gap-6 items-start">
        <aside className="hidden lg:block sticky top-24 rounded-3xl border border-[#2B1710]/10 dark:border-white/10 bg-white dark:bg-[#241209] max-h-[calc(100vh-8rem)] overflow-auto">{Sidebar}</aside>
        {open && <aside className="lg:hidden rounded-3xl border border-[#2B1710]/10 dark:border-white/10 bg-white dark:bg-[#241209]">{Sidebar}</aside>}
        <section className="min-w-0 pb-10">{children}</section>
      </div>
    </div>
  );
}
