"use client";
import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { api } from "@/lib/api";
import { StatCards } from "@/components/dashboard";
import { Card } from "@/components/ui/fields";
export default function CustomerOverview() {
  const [s, setS] = useState(null);
  useEffect(() => { api("/api/stats").then(setS).catch(() => {}); }, []);
  if (!s) return <p className="opacity-70">Loading your dashboard…</p>;
  const chart = [{ name: "Pending", value: s.pending }, { name: "Accepted", value: s.accepted }, { name: "Rejected", value: s.rejected }, { name: "Cancelled", value: s.cancelled }];
  return (
    <div>
      <h1 className="font-[family-name:var(--font-fraunces)] text-3xl font-black">Customer Overview</h1>
      <div className="mt-5"><StatCards stats={[["Total Orders", s.total], ["Pending", s.pending, "#B97A06"], ["Accepted", s.accepted, "#2F7D4F"], ["Rejected", s.rejected, "#C1272D"]]} /></div>
      <Card className="mt-6 p-5"><h2 className="font-bold mb-3">Orders by status</h2>
        <ResponsiveContainer width="100%" height={260}><BarChart data={chart}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" /><YAxis allowDecimals={false} /><Tooltip /><Bar dataKey="value" fill="#C1272D" radius={[8, 8, 0, 0]} /></BarChart></ResponsiveContainer>
      </Card>
    </div>
  );
}
