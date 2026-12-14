"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { Card } from "@/components/ui/fields";
import { Button } from "@/components/ui/button";
import { StatusBadge, EmptyState, fmtDate } from "@/components/dashboard";

export default function VendorOrders() {
  const [orders, setOrders] = useState(null);
  const load = () => api("/api/orders/vendor").then(setOrders).catch(() => setOrders([]));
  useEffect(() => { load(); }, []);
  async function decide(id, status) {
    try { await api(`/api/orders/${id}/status`, { method: "PATCH", body: { status } }); toast.success(`Order ${status}`); load(); }
    catch (e) { toast.error(e.message); }
  }
  if (!orders) return <p className="opacity-70">Loading customer orders…</p>;
  return (
    <div>
      <h1 className="font-[family-name:var(--font-fraunces)] text-3xl font-black">Customer Orders</h1>
      {orders.length === 0 ? <div className="mt-5"><EmptyState title="No orders yet" hint="When customers order your items, they will show up here." /></div> : (
        <div className="mt-5 space-y-4">{orders.map((o) => (
          <Card key={o.id} className="p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 flex-wrap"><h3 className="font-[family-name:var(--font-fraunces)] font-black text-lg">{o.item?.itemName}</h3><StatusBadge s={o.status} /></div>
                <p className="text-sm opacity-75 mt-1">Customer: <b>{o.customer?.name}</b> ({o.customer?.email})</p>
                <p className="text-sm opacity-75">Delivery: {o.deliveryDate} → {o.deliveryAddress}</p>
                {o.message && <p className="text-sm opacity-75">Message: “{o.message}”</p>}
                <p className="text-xs opacity-50">Requested {fmtDate(o.createdAt)}</p>
              </div>
              {o.status === "pending" && <div className="flex gap-2"><Button size="sm" onClick={() => decide(o.id, "accepted")}>Accept</Button><Button size="sm" variant="outline" className="text-red-600 border-red-200" onClick={() => decide(o.id, "rejected")}>Reject</Button></div>}
            </div>
          </Card>
        ))}</div>
      )}
    </div>
  );
}
