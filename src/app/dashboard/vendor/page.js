"use client";
import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { api } from "@/lib/api";
import { StatCards } from "@/components/dashboard";
import { Card } from "@/components/ui/fields";
import { Badge } from "@/components/ui/fields";
export default function VendorOverview() {
  const [s, setS] = useState(null);
  useEffect(() => { api("/api/stats").then(setS).catch(() => {}); }, []);
  if (!s) return <p className="opacity-70">Loading your dashboard…</p>;
  const chart = [{ name: "Total items", value: s.totalItems }, { name: "Active", value: s.activeItems }, { name: "Pending approval", value: s.pendingItems }, { name: "Pending orders", value: s.pendingOrders }, { name: "Accepted orders", value: s.acceptedOrders }];
  return (
    <div>
      <div className="flex flex-wrap items-center gap-3"><h1 className="font-[family-name:var(--font-fraunces)] text-3xl font-black">Vendor Overview</h1><Badge className="bg-[#F2A81D]/30 text-[#8a6103] capitalize">{s.subscriptionPlan} plan</Badge></div>
      <div className="mt-5"><StatCards stats={[["Total Menu Items", s.totalItems], ["Active Items", s.activeItems, "#2F7D4F"], ["Pending Orders", s.pendingOrders, "#B97A06"], ["Accepted Orders", s.acceptedOrders, "#2F7D4F"]]} /></div>
      <Card className="mt-6 p-5"><h2 className="font-bold mb-3">Your kitchen at a glance</h2>
        <ResponsiveContainer width="100%" height={260}><BarChart data={chart}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" /><YAxis allowDecimals={false} /><Tooltip /><Bar dataKey="value" fill="#E85D1F" radius={[8, 8, 0, 0]} /></BarChart></ResponsiveContainer>
      </Card>
    </div>
  );
}
