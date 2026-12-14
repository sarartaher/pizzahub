"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Card } from "@/components/ui/fields";
import { StatusBadge, fmtDate } from "@/components/dashboard";
export default function Transactions() {
  const [txs, setTxs] = useState([]);
  useEffect(() => { api("/api/transactions").then(setTxs).catch(() => {}); }, []);
  return (
    <div>
      <h1 className="font-[family-name:var(--font-fraunces)] text-3xl font-black">Transactions</h1>
      <p className="opacity-70 mt-1 text-sm">Read-only — payment records can only change through verified Stripe webhooks.</p>
      <div className="mt-5 space-y-3">{txs.map((t) => (
        <Card key={t.id} className="p-4 flex flex-wrap items-center gap-3 justify-between text-sm">
          <span><b>{t.vendor?.name || "Vendor"}</b> ({t.vendor?.email}) · {t.plan} · ${t.amount} {(t.currency || "usd").toUpperCase()}</span>
          <span className="flex items-center gap-2"><span className="opacity-60">{fmtDate(t.createdAt)}</span><StatusBadge s={t.status} /></span>
        </Card>
      ))}{txs.length === 0 && <p className="opacity-70">No transactions yet.</p>}</div>
    </div>
  );
}
