"use client";
import { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2 } from "lucide-react";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
function Inner() {
  const sp = useSearchParams(); const sessionId = sp.get("session_id");
  const [msg, setMsg] = useState("Verifying your payment with Stripe…");
  useEffect(() => {
    if (!sessionId) { setMsg("Payment completed. Premium is activated once Stripe confirms via webhook."); return; }
    api("/api/payments/verify-session", { method: "POST", body: { sessionId } })
      .then((d) => setMsg(d.status === "paid" ? "Payment confirmed — your Premium subscription is now active!" : "We are still waiting for Stripe confirmation; it can take a few seconds."))
      .catch((e) => setMsg(e.message + " Premium activates automatically once the webhook confirms."));
  }, [sessionId]);
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <CheckCircle2 size={56} className="mx-auto text-[#2F7D4F]" />
      <h1 className="font-[family-name:var(--font-fraunces)] text-4xl font-black mt-4">Payment Successful</h1>
      <p className="opacity-75 mt-2 flex items-center justify-center gap-2">{msg === "Verifying your payment with Stripe…" && <Loader2 className="animate-spin" size={16} />}{msg}</p>
      <Link href="/dashboard/vendor/subscription"><Button className="mt-6">Go to Subscription</Button></Link>
    </div>
  );
}
export default function SuccessPage() { return <Suspense><Inner /></Suspense>; }
