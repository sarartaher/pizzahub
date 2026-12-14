"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { Card } from "@/components/ui/fields";
import { Button } from "@/components/ui/button";
import { StatusBadge, OrderTimeline, EmptyState, fmtDate } from "@/components/dashboard";

export default function MyOrders() {
  const [orders, setOrders] = useState(null); const [openId, setOpenId] = useState(null);
  const load = () => api("/api/orders/mine").then(setOrders).catch(() => setOrders([]));
  useEffect(() => { load(); }, []);
  async function cancel(id) {
    try { await api(`/api/orders/${id}/status`, { method: "PATCH", body: { status: "cancelled" } }); toast.success("Order cancelled"); load(); }
    catch (e) { toast.error(e.message); }
  }
  if (!orders) return <p className="opacity-70">Loading orders…</p>;
  return (
    <div>
      <h1 className="font-[family-name:var(--font-fraunces)] text-3xl font-black">My Orders</h1>
      {orders.length === 0 ? <div className="mt-5"><EmptyState title="No orders yet" hint="Head to Browse Menu and find your first slice." /></div> : (
        <div className="mt-5 space-y-4">{orders.map((o) => (
          <Card key={o.id} className="p-5">
            <div className="flex flex-wrap gap-4 items-start">
              {o.item?.images?.[0] && <div className="relative h-20 w-24 rounded-xl overflow-hidden shrink-0"><Image src={o.item.images[0]} alt="" fill className="object-cover" unoptimized={o.item.images[0].startsWith("data:")} /></div>}
              <div className="flex-1 min-w-52">
                <div className="flex flex-wrap items-center gap-2"><h3 className="font-[family-name:var(--font-fraunces)] font-black text-lg">{o.item?.itemName || "Menu item"}</h3><StatusBadge s={o.status} /></div>
                <p className="text-sm opacity-75 mt-1">{o.vendor?.businessName || o.vendor?.name} · Delivery {o.deliveryDate} to {o.deliveryAddress}</p>
                <p className="text-xs opacity-60">Requested {fmtDate(o.createdAt)}{o.message ? ` · “${o.message}”` : ""}</p>
                <OrderTimeline status={o.status} />
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={() => setOpenId(openId === o.id ? null : o.id)}>{openId === o.id ? "Hide details" : "View details"}</Button>
                {o.status === "pending" && <Button size="sm" variant="outline" onClick={() => cancel(o.id)}>Cancel order</Button>}
              </div>
            </div>
            {openId === o.id && <div className="mt-4 grid sm:grid-cols-2 gap-3 text-sm border-t pt-3"><p><b>Customer:</b> {o.customer?.name} ({o.customer?.email})</p><p><b>Vendor:</b> {o.vendor?.name}</p><p><b>Delivery date:</b> {o.deliveryDate}</p><p><b>Address:</b> {o.deliveryAddress}</p><p><b>Message:</b> {o.message || "—"}</p><p><b>Status:</b> {o.status}</p></div>}
          </Card>
        ))}</div>
      )}
    </div>
  );
}
