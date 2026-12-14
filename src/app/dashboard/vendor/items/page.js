"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { Card } from "@/components/ui/fields";
import { Button } from "@/components/ui/button";
import { StatusBadge, EmptyState, money } from "@/components/dashboard";

export default function MyItems() {
  const [items, setItems] = useState(null);
  const load = () => api("/api/menu-items/mine").then(setItems).catch(() => setItems([]));
  useEffect(() => { load(); }, []);
  async function act(id, fn, msg) { try { await fn(); toast.success(msg); load(); } catch (e) { toast.error(e.message); } }
  if (!items) return <p className="opacity-70">Loading your menu…</p>;
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3"><h1 className="font-[family-name:var(--font-fraunces)] text-3xl font-black">My Menu Items</h1><Link href="/dashboard/vendor/items/new"><Button size="sm">+ Add Menu Item</Button></Link></div>
      {items.length === 0 ? <div className="mt-5"><EmptyState title="No menu items yet" hint="Add your first pizza — it will appear here as Pending until an admin approves it." /></div> : (
        <div className="mt-5 grid sm:grid-cols-2 xl:grid-cols-3 gap-4">{items.map((it) => (
          <Card key={it.id} className="overflow-hidden">
            <div className="relative aspect-[4/3]"><Image src={it.images?.[0]} alt={it.itemName} fill className="object-cover" unoptimized={it.images?.[0]?.startsWith("data:")} /></div>
            <div className="p-4">
              <div className="flex items-center justify-between gap-2"><h3 className="font-[family-name:var(--font-fraunces)] font-bold">{it.itemName}</h3><StatusBadge s={it.status} /></div>
              <p className="text-sm opacity-70 mt-1">{it.category} · {money(it.price)} · {it.location}</p>
              <div className="flex flex-wrap gap-2 mt-3">
                <Link href={`/dashboard/vendor/items/${it.id}/edit`}><Button size="sm" variant="outline">Edit</Button></Link>
                {it.status === "approved" && <Button size="sm" variant="outline" onClick={() => act(it.id, () => api(`/api/menu-items/${it.id}`, { method: "PATCH", body: { status: "inactive" } }), "Item paused")}>Pause</Button>}
                {it.status === "inactive" && <Button size="sm" variant="outline" onClick={() => act(it.id, () => api(`/api/menu-items/${it.id}`, { method: "PATCH", body: { status: "approved" } }), "Item live again")}>Make active</Button>}
                <Button size="sm" variant="outline" className="text-red-600 border-red-200" onClick={() => act(it.id, () => api(`/api/menu-items/${it.id}`, { method: "DELETE" }), "Item deleted")}>Delete</Button>}
              </div>
            </div>
          </Card>
        ))}</div>
      )}
    </div>
  );
}
