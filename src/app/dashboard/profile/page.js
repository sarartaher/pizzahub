"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input, Label, Card, Badge } from "@/components/ui/fields";

export default function ProfileSettings() {
  const [f, setF] = useState({ name: "", image: "", businessName: "" }); const [me, setMe] = useState(null); const [saving, setSaving] = useState(false);
  useEffect(() => { api("/api/profile/me").then((m) => { setMe(m); setF({ name: m.name || "", image: m.image || "", businessName: m.businessName || "" }); }); }, []);
  async function save(e) {
    e.preventDefault(); setSaving(true);
    try { await api("/api/profile/me", { method: "PATCH", body: f }); toast.success("Profile updated"); } catch (e2) { toast.error(e2.message); } finally { setSaving(false); }
  }
  return (
    <div>
      <h1 className="font-[family-name:var(--font-fraunces)] text-3xl font-black">Profile Settings</h1>
      <Card className="mt-5 p-6 max-w-xl">
        <div className="flex items-center gap-4 mb-5">
          {f.image ? <img src={f.image} alt="" className="h-16 w-16 rounded-full object-cover" /> : <span className="h-16 w-16 rounded-full bg-[#E85D1F] text-white grid place-items-center text-2xl font-black">{(f.name || "?")[0]}</span>}
          <div><p className="font-bold">{me?.name}</p><p className="text-sm opacity-70">{me?.email}</p>
            <div className="flex gap-2 mt-1"><Badge className="bg-[#C1272D]/10 text-[#C1272D] capitalize">{me?.role}</Badge>{me?.subscriptionPlan === "premium" && <Badge className="bg-[#F2A81D]/30 text-[#8a6103]">Premium</Badge>}</div></div>
        </div>
        <form onSubmit={save} className="space-y-4">
          <div><Label>Full Name</Label><Input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></div>
          {me?.role === "vendor" && <div><Label>Business / Restaurant Name</Label><Input value={f.businessName} onChange={(e) => setF({ ...f, businessName: e.target.value })} /></div>}
          <div><Label>Profile Image URL</Label><Input value={f.image} onChange={(e) => setF({ ...f, image: e.target.value })} placeholder="https://…" /></div>
          <Button disabled={saving}>{saving ? "Saving…" : "Save Changes"}</Button>
          <p className="text-xs opacity-60">Role and subscription cannot be changed here — they are managed securely by the platform.</p>
        </form>
      </Card>
    </div>
  );
}
