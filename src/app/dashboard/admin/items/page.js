"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { Card, Input, Select } from "@/components/ui/fields";
import { Button } from "@/components/ui/button";
import { StatusBadge, money } from "@/components/dashboard";

export default function AdminItems() {
  const [items, setItems] = useState([]); const [search, setSearch] = useState(""); const [status, setStatus] = useState("");
  const load = () => api(`/api/users/admin/all-items?search=${encodeURIComponent(search)}&status=${status}`).then(setItems).catch(() => setItems([]));
  useEffect(() => { load(); }, [search, status]); // eslint-disable-line
  async function setStat(id, s) { try { await api(`/api/menu-items/${id}`, { method: "PATCH", body: { status: s } }); toast.success(`Item ${s}`); load(); } catch (e) { toast.error(e.message); } }
  async function del(id) { try { await api(`/api/menu-items/${id}`, { method: "DELETE" }); toast.success("Item deleted"); load(); } catch (e) { toast.error(e.message); } }
  return (
    <div>
      <h1 className="font-[family-name:var(--font-fraunces)] text-3xl font-black">Manage Menu Items</h1>
      <div className="mt-4 grid sm:grid-cols-2 gap-3 max-w-xl">
        <Input placeholder="Search items…" value={search} onChange={(e) => setSearch(e.target.value)} />
        <Select value={status} onChange={(e) => setStatus(e.target.value)}><option value="">All statuses</option>{["pending", "approved", "rejected", "inactive"].map((s) => <option key={s}>{s}</option>)}</Select>
      </div>
      <div className="mt-5 space-y-3">{items.map((it) => (
        <Card key={it.id} className="p-4 flex flex-wrap gap-4 items-center">
          <div className="relative h-16 w-24 rounded-xl overflow-hidden shrink-0"><Image src={it.images?.[0]} alt="" fill className="object-cover" unoptimized={it.images?.[0]?.startsWith("data:")} /></div>
          <div className="flex-1 min-w-48"><p className="font-bold">{it.itemName}</p><p className="text-sm opacity-70">{it.category} · {money(it.price)} · {it.location} · by {it.vendor?.businessName || it.vendor?.name}</p></div>
          <StatusBadge s={it.status} />
          <div className="flex flex-wrap gap-2">
            {it.status !== "approved" && <Button size="sm" onClick={() => setStat(it.id, "approved")}>Approve</Button>}
            {it.status !== "rejected" && <Button size="sm" variant="outline" className="text-red-600 border-red-200" onClick={() => setStat(it.id, "rejected")}>Reject</Button>}
            {it.status === "approved" && <Button size="sm" variant="outline" onClick={() => setStat(it.id, "inactive")}>Deactivate</Button>}
            <Button size="sm" variant="outline" className="text-red-600 border-red-200" onClick={() => del(it.id)}>Delete</Button>
          </div>
        </Card>
      ))}{items.length === 0 && <p className="opacity-70">No items found.</p>}</div>
    </div>
  );
}
