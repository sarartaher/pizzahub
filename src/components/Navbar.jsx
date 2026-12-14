"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Pizza, Menu, X, ChevronDown, LayoutDashboard, Settings, LogOut } from "lucide-react";
import { useSession, signOut } from "@/lib/auth-client";
import { api } from "@/lib/api";
import ThemeToggle from "./ThemeToggle";
import { toast } from "sonner";

export default function Navbar() {
  const { data: session, isPending } = useSession();
  const user = session?.user;
  const [profile, setProfile] = useState(null);
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const router = useRouter();
  const ref = useRef(null);

  useEffect(() => {
    if (!user) { setProfile(null); return; }
    api("/api/profile/me").then(setProfile).catch(() => setProfile(user));
  }, [user?.id]); // eslint-disable-line

  useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", h); return () => document.removeEventListener("mousedown", h);
  }, []);

  const role = profile?.role || user?.role;
  const dash = role === "admin" ? "/dashboard/admin" : role === "vendor" ? "/dashboard/vendor" : "/dashboard/customer";
  const logout = async () => { localStorage.removeItem("ph_token"); await signOut(); toast.success("Signed out"); router.push("/"); router.refresh(); };

  return (
    <header className="sticky top-0 z-40 bg-[#FFF6E9]/90 dark:bg-[#170B06]/90 backdrop-blur border-b border-[#2B1710]/10 dark:border-white/10">
      <nav className="mx-auto max-w-7xl px-4 h-16 flex items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2 font-[family-name:var(--font-fraunces)] text-2xl font-black text-[#C1272D]">
          <span className="h-9 w-9 grid place-items-center rounded-full bg-[#C1272D] text-white"><Pizza size={20} /></span>PizzaHub
        </Link>
        <div className="hidden md:flex items-center gap-6 font-medium">
          <Link className="hover:text-[#C1272D]" href="/">Home</Link>
          <Link className="hover:text-[#C1272D]" href="/menu">Browse Menu</Link>
          {user && <Link className="hover:text-[#C1272D]" href={dash}>Dashboard</Link>}
        </div>
        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          {!isPending && !user && (
            <div className="hidden sm:flex items-center gap-2">
              <Link href="/sign-in" className="px-4 py-2 font-semibold hover:text-[#C1272D]">Sign In</Link>
              <Link href="/sign-up" className="rounded-full bg-[#C1272D] text-white px-5 py-2.5 font-semibold hover:bg-[#9E1F24]">Sign Up</Link>
            </div>
          )}
          {user && (
            <div className="relative" ref={ref}>
              <button onClick={() => setOpen(!open)} className="flex items-center gap-2 rounded-full pl-1 pr-2 py-1 hover:bg-[#C1272D]/10">
                {profile?.image || user.image
                  ? <img src={profile?.image || user.image} alt="" className="h-9 w-9 rounded-full object-cover" />
                  : <span className="h-9 w-9 rounded-full bg-[#E85D1F] text-white grid place-items-center font-bold">{(profile?.name || user.name || "U")[0]}</span>}
                <span className="hidden sm:block max-w-28 truncate font-semibold">{profile?.name || user.name}</span>
                <ChevronDown size={16} />
              </button>
              {open && (
                <div className="absolute right-0 mt-2 w-56 rounded-2xl border bg-white dark:bg-[#241209] shadow-xl p-2 text-sm">
                  <div className="px-3 py-2 border-b mb-1"><p className="font-bold truncate">{profile?.name || user.name}</p><p className="text-xs opacity-70 truncate">{user.email}</p><p className="text-xs capitalize text-[#C1272D] font-semibold">{role}</p></div>
                  <Link onClick={() => setOpen(false)} href={dash} className="flex gap-2 items-center px-3 py-2 rounded-lg hover:bg-[#C1272D]/10"><LayoutDashboard size={16} /> Dashboard</Link>
                  <Link onClick={() => setOpen(false)} href="/dashboard/profile" className="flex gap-2 items-center px-3 py-2 rounded-lg hover:bg-[#C1272D]/10"><Settings size={16} /> Profile Settings</Link>
                  <button onClick={logout} className="w-full flex gap-2 items-center px-3 py-2 rounded-lg hover:bg-[#C1272D]/10 text-left"><LogOut size={16} /> Logout</button>
                </div>
              )}
            </div>
          )}
          <button className="md:hidden h-10 w-10 grid place-items-center" onClick={() => setMobile(!mobile)} aria-label="Menu">{mobile ? <X /> : <Menu />}</button>
        </div>
      </nav>
      {mobile && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-1 font-medium">
          <Link onClick={() => setMobile(false)} href="/" className="py-2">Home</Link>
          <Link onClick={() => setMobile(false)} href="/menu" className="py-2">Browse Menu</Link>
          {user
            ? <Link onClick={() => setMobile(false)} href={dash} className="py-2">Dashboard</Link>
            : <><Link onClick={() => setMobile(false)} href="/sign-in" className="py-2">Sign In</Link><Link onClick={() => setMobile(false)} href="/sign-up" className="py-2 text-[#C1272D] font-bold">Sign Up</Link></>}
        </div>
      )}
    </header>
  );
}
