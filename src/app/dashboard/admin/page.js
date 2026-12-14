"use client";
import { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";
import { api } from "@/lib/api";
import { StatCards } from "@/components/dashboard";
import { Card } from "@/components/ui/fields";
export default function AdminOverview() {
  const [s, setS] = useState(null);
  useEffect(() => { api("/api/stats").then(setS).catch(() => {}); }, []);
  if (!s) return <p className="opacity-70">Loading admin overview…</p>;
  const pie = [{ name: "Vendors", value: s.totalVendors }, { name: "Customers", value: s.totalCustomers }];
  const bars = [{ name: "Menu items", value: s.totalItems }, { name: "Pending items", value: s.pendingItems }, { name: "Orders", value: s.totalOrders }, { name: "Paid txns", value: s.paidTransactions }];
  return (
    <div>
      <h1 className="font-[family-name:var(--font-fraunces)] text-3xl font-black">Admin Overview</h1>
      <div className="mt-5"><StatCards stats={[["Registered Users", s.totalUsers], ["Vendors", s.totalVendors, "#E85D1F"], ["Customers", s.totalCustomers, "#2F7D4F"], ["Menu Items", s.totalItems]]} /></div>
      <div className="mt-5"><StatCards stats={[["Pending Items", s.pendingItems, "#B97A06"], ["Total Orders", s.totalOrders], ["Transactions", s.totalTransactions], ["Paid Transactions", s.paidTransactions, "#2F7D4F"]]} /></div>
      <div className="mt-6 grid lg:grid-cols-2 gap-5">
        <Card className="p-5"><h2 className="font-bold mb-2">Users by role</h2><ResponsiveContainer width="100%" height={260}><PieChart><Pie data={pie} dataKey="value" nameKey="name" outerRadius={85} label>{pie.concat([]).map((_, i) => <Cell key={i} fill={["#C1272D", "#2F7D4F"][i % 2]} />)}</Pie><Tooltip /><Legend /></PieChart></ResponsiveContainer></Card>
        <Card className="p-5"><h2 className="font-bold mb-2">Platform activity</h2><ResponsiveContainer width="100%" height={260}><BarChart data={bars}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" /><YAxis allowDecimals={false} /><Tooltip /><Bar dataKey="value" fill="#F2A81D" radius={[8, 8, 0, 0]} /></BarChart></ResponsiveContainer></Card>
      </div>
    </div>
  );
}
