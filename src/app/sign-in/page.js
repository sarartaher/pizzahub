"use client";
import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { signIn } from "@/lib/auth-client";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input, Label, Card } from "@/components/ui/fields";

function Form() {
  const router = useRouter(); const sp = useSearchParams();
  const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
  const [err, setErr] = useState(""); const [loading, setLoading] = useState(false);
  async function submit(e) {
    e.preventDefault(); setErr(""); setLoading(true);
    const { error } = await signIn.email({ email, password });
    if (error) { setErr(error.message || "Sign in failed"); setLoading(false); return; }
    let role = "customer";
    try { const t = await api("/api/auth-token"); localStorage.setItem("ph_token", t.token); const me = await api("/api/profile/me"); role = me.role; } catch (e2) { setErr(e2.message); setLoading(false); return; }
    toast.success("Welcome back!");
    const redirect = sp.get("redirect");
    router.push(redirect || (role === "admin" ? "/dashboard/admin" : role === "vendor" ? "/dashboard/vendor" : "/dashboard/customer"));
    router.refresh(); setLoading(false);
  }
  return (
    <Card className="p-6 sm:p-8">
      <h1 className="font-[family-name:var(--font-fraunces)] text-3xl font-black">Sign In</h1>
      <p className="text-sm opacity-70 mt-1">Pick up right where your last slice left off.</p>
      <form onSubmit={submit} className="mt-6 space-y-4">
        <div><Label>Email</Label><Input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
        <div><Label>Password</Label><Input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} /></div>
        {err && <p className="rounded-lg bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-200 px-3 py-2 text-sm">{err}</p>}
        <Button className="w-full" disabled={loading}>{loading ? "Signing in…" : "Sign In"}</Button>
      </form>
      <div className="my-4 text-center text-xs opacity-60">or</div>
      <Button variant="outline" className="w-full" onClick={() => signIn.social({ provider: "google", callbackURL: "/dashboard/customer" })}>Continue with Google</Button>
      <p className="text-sm text-center mt-4">New to PizzaHub? <Link href="/sign-up" className="text-[#C1272D] font-bold">Sign Up</Link></p>
    </Card>
  );
}
export default function SignInPage() { return <div className="mx-auto max-w-md px-4 py-12"><Suspense><Form /></Suspense></div>; }
