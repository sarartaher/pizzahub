"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useSession } from "@/lib/auth-client";
import { api } from "@/lib/api";
export default function DashboardHome() {
  const router = useRouter(); const { data: session, isPending } = useSession();
  useEffect(() => {
    if (isPending) return;
    if (!session) { router.replace("/sign-in"); return; }
    api("/api/profile/me").then((me) => router.replace(me.role === "admin" ? "/dashboard/admin" : me.role === "vendor" ? "/dashboard/vendor" : "/dashboard/customer")).catch(() => router.replace("/sign-in"));
  }, [session, isPending]); // eslint-disable-line
  return <div className="py-32 grid place-items-center"><Loader2 className="animate-spin text-[#C1272D]" size={36} /></div>;
}
