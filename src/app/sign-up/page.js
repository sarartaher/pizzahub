"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Pizza } from "lucide-react";
import { signUp, signIn } from "@/lib/auth-client";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input, Label, Card } from "@/components/ui/fields";

export default function SignUpPage() {
  const router = useRouter();
  const [f, setF] = useState({ name: "", email: "", password: "", image: "", role: "customer", businessName: "" });
  const [err, setErr] = useState(""); const [loading, setLoading] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  async function persistTokenAndGo(role) {
    try { const t = await api("/api/auth-token"); localStorage.setItem("ph_token", t.token); } catch {}
    router.push(role === "vendor" ? "/dashboard/vendor" : "/dashboard/customer"); router.refresh();
  }
  async function submit(e) {
    e.preventDefault(); setErr(""); setLoading(true);
    if (!/^(?=.*[a-z])(?=.*[A-Z]).{6,}$/.test(f.password)) { setErr("Password must be at least 6 characters with one uppercase and one lowercase letter."); setLoading(false); return; }
    const { error } = await signUp.email({ name: f.name, email: f.email, password: f.password, image: f.image || undefined, role: f.role, businessName: f.role === "vendor" ? f.businessName : undefined });
    setLoading(false);
    if (error) { setErr(error.message || "Sign up failed"); return; }
    toast.success("Account created. Welcome to PizzaHub!");
    persistTokenAndGo(f.role);
  }
  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <Card className="p-6 sm:p-8">
        <div className="flex items-center gap-2 text-[#C1272D] font-[family-name:var(--font-fraunces)] text-2xl font-black"><Pizza /> PizzaHub</div>
        <h1 className="font-[family-name:var(--font-fraunces)] text-3xl font-black mt-2">Create your account</h1>
        <p className="text-sm opacity-70 mt-1">Order as a customer, or open your restaurant as a vendor.</p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <div><Label>Full Name</Label><Input required value={f.name} onChange={set("name")} placeholder="Your name" /></div>
          <div><Label>Email</Label><Input required type="email" value={f.email} onChange={set("email")} placeholder="you@example.com" /></div>
          <div><Label>Account Role</Label>
            <div className="grid grid-cols-2 gap-2">
              {[["customer", "Customer"], ["vendor", "Vendor (Restaurant)"]].map(([v, l]) => (
                <button type="button" key={v} onClick={() => setF({ ...f, role: v })} className={`rounded-xl border-2 px-3 py-2.5 text-sm font-semibold ${f.role === v ? "border-[#C1272D] bg-[#C1272D]/10 text-[#C1272D]" : "border-[#2B1710]/15"}`}>{l}</button>
              ))}
            </div>
          </div>
          {f.role === "vendor" && <div><Label>Restaurant / Business Name</Label><Input value={f.businessName} onChange={set("businessName")} placeholder="e.g. Demo Trattoria" /></div>}
          <div><Label>Profile Image URL (optional)</Label><Input value={f.image} onChange={set("image")} placeholder="https://…" /></div>
          <div><Label>Password</Label><Input required type="password" value={f.password} onChange={set("password")} placeholder="6+ chars, upper + lower case" /></div>
          {err && <p className="rounded-lg bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-200 px-3 py-2 text-sm">{err}</p>}
          <Button className="w-full" disabled={loading}>{loading ? "Creating account…" : "Sign Up"}</Button>
        </form>
        <div className="my-4 text-center text-xs opacity-60">or</div>
        <Button variant="outline" className="w-full" onClick={() => signIn.social({ provider: "google", callbackURL: "/dashboard/customer" })}>Continue with Google</Button>
        <p className="text-sm text-center mt-4">Already have an account? <Link href="/sign-in" className="text-[#C1272D] font-bold">Sign In</Link></p>
      </Card>
    </div>
  );
}
