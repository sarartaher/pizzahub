"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Upload, Loader2 } from "lucide-react";
import { api } from "@/lib/api";
import { CATEGORIES, LOCATIONS } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea, Select } from "@/components/ui/fields";

export default function ItemForm({ initial, itemId }) {
  const router = useRouter();
  const [f, setF] = useState(initial || { itemName: "", category: "Classic Pizzas", description: "", price: "", location: "Downtown", images: [] });
  const [file, setFile] = useState(null); const [extraUrl, setExtraUrl] = useState(""); const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault(); setBusy(true);
    try {
      let images = [...(f.images || [])];
      if (file) {
        const fd = new FormData(); fd.append("image", file);
        const up = await api("/api/upload", { method: "POST", formData: fd });
        images = [up.url, ...images];
        if (up.fallback) toast("ImgBB key not configured — image stored temporarily. Add IMGBB_API_KEY on the server for permanent hosting.");
      }
      if (extraUrl.trim()) images = [...images, extraUrl.trim()];
      if (!images.length) throw new Error("Please upload an item image (file) or paste an image URL.");
      const payload = { ...f, price: Number(f.price), images: images.slice(0, 5) };
      if (itemId) { await api(`/api/menu-items/${itemId}`, { method: "PATCH", body: payload }); toast.success("Menu item updated"); }
      else { await api("/api/menu-items", { method: "POST", body: payload }); toast.success("Menu item submitted for admin approval"); }
      router.push("/dashboard/vendor/items"); router.refresh();
    } catch (e2) { toast.error(e2.message); } finally { setBusy(false); }
  }
  return (
    <form onSubmit={submit} className="mt-5 space-y-4 max-w-2xl rounded-3xl border border-[#2B1710]/10 dark:border-white/10 bg-white dark:bg-[#241209] p-6">
      <div><Label>Item Name</Label><Input required value={f.itemName} onChange={set("itemName")} placeholder="e.g. Wood-Fired Margherita" /></div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div><Label>Category</Label><Select value={f.category} onChange={set("category")}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</Select></div>
        <div><Label>Price (USD)</Label><Input required type="number" step="0.01" min="0.01" value={f.price} onChange={set("price")} placeholder="12.99" /></div>
      </div>
      <div><Label>Description</Label><Textarea required value={f.description} onChange={set("description")} placeholder="Ingredients, size, what makes it special…" /></div>
      <div><Label>Location (area / city)</Label><Input required list="locs" value={f.location} onChange={set("location")} /><datalist id="locs">{LOCATIONS.map((l) => <option key={l} value={l} />)}</datalist></div>
      <div><Label>Item Image (required — file upload via ImgBB)</Label>
        <label className="flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-[#C1272D]/40 px-4 py-4 text-sm font-semibold hover:bg-[#C1272D]/5">
          <Upload size={18} className="text-[#C1272D]" /> {file ? file.name : "Choose an image file"}
          <input type="file" accept="image/*" className="hidden" onChange={(e) => setFile(e.target.files?.[0] || null)} />
        </label>
        <p className="text-xs opacity-60 mt-1.5">…or add more image URLs</p>
        <Input className="mt-1" value={extraUrl} onChange={(e) => setExtraUrl(e.target.value)} placeholder="https://… (optional extra image)" />
        {f.images?.length > 0 && <div className="flex gap-2 mt-3">{f.images.map((s, i) => <img key={i} src={s} alt="" className="h-16 w-20 object-cover rounded-lg" />)}</div>}
      </div>
      <Button disabled={busy} className="w-full">{busy ? <Loader2 className="animate-spin" size={17} /> : null}{itemId ? "Save Changes" : "Submit for Approval"}</Button>
    </form>
  );
}
