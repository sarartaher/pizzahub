"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Check, Crown, Loader2 } from "lucide-react";
import { api } from "@/lib/api";
import { Card } from "@/components/ui/fields";
import { Button } from "@/components/ui/button";
import { StatusBadge, fmtDate } from "@/components/dashboard";

export default function Subscription() {
  const [me, setMe] = useState(null); const [txs, setTxs] = useState([]); const [busy, setBusy] = useState(false);
  const load = () => { api("/api/profile/me").then(setMe).catch(() => {}); api("/api/transactions").then(setTxs).catch(() => {}); };
  useEffect(() => { load(); }, []);
  async function upgrade() {
    setBusy(true);
    try { const d = await api("/api/payments/create-checkout", { method: "POST", body: {} }); window.location.href = d.url; }
    catch (e) { toast.error(e.message); setBusy(false); }
  }
  const premium = me?.subscriptionPlan === "premium";
  return (
    <div>
      <h1 className="font-[family-name:var(--font-fraunces)] text-3xl font-black">Subscription</h1>
      <div className="mt-5 grid md:grid-cols-2 gap-5 max-w-3xl">
        <Card className={`p-6 ${!premium ? "ring-2 ring-[#C1272D]" : ""}`}>
          <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-black">Free</h2><p className="text-3xl font-black mt-1">$0</p>
          <ul className="mt-3 space-y-1.5 text-sm">{["Max 3 active menu items", "Basic vendor dashboard", "Customer order management"].map((x) => <li key={x} className="flex gap-2"><Check size={15} className="text-[#2F7D4F] mt-0.5" />{x}</li>)}</ul>
          {!premium && <p className="mt-4 text-sm font-bold text-[#C1272D]">Your current plan</p>}
        </Card>
        <Card className={`p-6 ${premium ? "ring-2 ring-[#F2A81D]" : ""}`}>
          <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-black flex items-center gap-2">Premium <Crown className="text-[#F2A81D]" /></h2><p className="text-3xl font-black mt-1">$29<span className="text-base opacity-60">/month</span></p>
          <ul className="mt-3 space-y-1.5 text-sm">{["Unlimited active menu items", "Premium vendor badge", "Featured placement on homepage", "All Free features"].map((x) => <li key={x} className="flex gap-2"><Check size={15} className="text-[#2F7D4F] mt-0.5" />{x}</li>)}</ul>
          {premium ? <p className="mt-4 text-sm font-bold text-[#2F7D4F]">Active until {me.subscriptionExpiresAt ? fmtDate(me.subscriptionExpiresAt) : "—"}</p>
            : <Button className="mt-4 w-full" variant="gold" disabled={busy} onClick={upgrade}>{busy ? <Loader2 className="animate-spin" size={16} /> : null} Upgrade to Premium</Button>}
        </Card>
      </div>
      <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-black mt-8">Payment History</h2>
      <div className="mt-3 space-y-3 max-w-3xl">
        {txs.length === 0 ? <p className="opacity-70 text-sm">No payments yet.</p> : txs.map((t) => (
          <Card key={t.id} className="p-4 flex flex-wrap items-center gap-3 justify-between text-sm">
            <span><b>{t.plan}</b> · ${t.amount} {t.currency?.toUpperCase()} · {fmtDate(t.createdAt)}</span><StatusBadge s={t.status} />
          </Card>
        ))}
      </div>
    </div>
  );
}
