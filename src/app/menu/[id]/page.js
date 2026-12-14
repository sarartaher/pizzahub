"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { toast } from "sonner";
import { MapPin, Store, Crown, Star, Loader2, ArrowLeft } from "lucide-react";
import { api } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { FALLBACK_ITEMS } from "@/lib/data";
import { money } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea, Card } from "@/components/ui/fields";

export default function ItemDetails() {
  const { id } = useParams(); const router = useRouter();
  const { data: session } = useSession();
  const [item, setItem] = useState(null); const [loading, setLoading] = useState(true); const [error, setError] = useState("");
  const [form, setForm] = useState({ deliveryDate: "", deliveryAddress: "", message: "" }); const [placing, setPlacing] = useState(false);
  const [review, setReview] = useState({ rating: 5, text: "" });

  useEffect(() => {
    api(`/api/menu-items/${id}`).then(setItem).catch(() => {
      const f = FALLBACK_ITEMS.find((x) => x.id === id);
      if (f) setItem(f); else setError("This menu item could not be found. It may have been removed by the restaurant.");
    }).finally(() => setLoading(false));
  }, [id]);

  async function placeOrder(e) {
    e.preventDefault();
    if (!session) { router.push(`/sign-in?redirect=${encodeURIComponent(`/menu/${id}`)}`); return; }
    setPlacing(true);
    try {
      await api("/api/orders", { method: "POST", body: { itemId: id, ...form } });
      toast.success("Order placed! The vendor will review it shortly.");
      router.push("/dashboard/customer/orders");
    } catch (e2) { toast.error(e2.message); } finally { setPlacing(false); }
  }
  async function submitReview(e) {
    e.preventDefault();
    if (!session) { router.push("/sign-in"); return; }
    try { await api(`/api/menu-items/${id}/reviews`, { method: "POST", body: review }); toast.success("Thanks for the review!"); setItem({ ...item, reviews: [...(item.reviews || []), { ...review, userName: session.user.name, createdAt: new Date() }] }); setReview({ rating: 5, text: "" }); }
    catch (e2) { toast.error(e2.message); }
  }

  if (loading) return <div className="py-28 grid place-items-center"><Loader2 className="animate-spin text-[#C1272D]" size={36} /></div>;
  if (error || !item) return <div className="mx-auto max-w-xl px-4 py-24 text-center"><h1 className="font-[family-name:var(--font-fraunces)] text-3xl font-black">Item not found</h1><p className="opacity-70 mt-2">{error}</p><Button className="mt-5" onClick={() => router.push("/menu")}>Back to Browse Menu</Button></div>;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <button onClick={() => router.back()} className="inline-flex items-center gap-1 font-semibold text-sm hover:text-[#C1272D]"><ArrowLeft size={16} /> Back</button>
      <div className="mt-4 grid lg:grid-cols-2 gap-8">
        <div>
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden">
            <Image src={item.images?.[0]} alt={item.itemName} fill className="object-cover" unoptimized={item.images?.[0]?.startsWith("data:")} />
            {item.vendor?.subscriptionPlan === "premium" && <span className="absolute top-4 left-4 inline-flex items-center gap-1 rounded-full bg-[#F2A81D] text-[#2B1710] text-xs font-black px-3 py-1.5"><Crown size={13} /> Premium Vendor</span>}
          </div>
          <div className="flex gap-3 mt-3">
            {item.images?.slice(1).map((src, i) => <div key={i} className="relative h-20 w-28 rounded-xl overflow-hidden"><Image src={src} alt="" fill className="object-cover" unoptimized={src.startsWith("data:")} /></div>)}
          </div>
        </div>
        <div>
          <p className="font-bold text-[#E85D1F]">{item.category}</p>
          <h1 className="font-[family-name:var(--font-fraunces)] text-4xl font-black mt-1">{item.itemName}</h1>
          <p className="text-3xl font-black text-[#C1272D] mt-2">{money(item.price)}</p>
          <p className="mt-3 leading-relaxed opacity-80">{item.description}</p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm font-medium">
            <span className="inline-flex items-center gap-1.5"><MapPin size={16} className="text-[#C1272D]" />{item.location}</span>
            <span className="inline-flex items-center gap-1.5"><Store size={16} className="text-[#C1272D]" />{item.vendor?.businessName || item.vendor?.name || "PizzaHub Kitchen"}</span>
          </div>

          <Card className="mt-6 p-5">
            <h2 className="font-[family-name:var(--font-fraunces)] text-xl font-black">Order this item</h2>
            {!session && <p className="text-sm opacity-70 mt-1">Sign in to place an order — vendors and admins cannot order as customers.</p>}
            <form onSubmit={placeOrder} className="mt-4 space-y-3">
              <div><Label>Delivery Date</Label><Input required type="date" min={new Date().toISOString().slice(0, 10)} value={form.deliveryDate} onChange={(e) => setForm({ ...form, deliveryDate: e.target.value })} /></div>
              <div><Label>Delivery Address</Label><Input required value={form.deliveryAddress} onChange={(e) => setForm({ ...form, deliveryAddress: e.target.value })} placeholder="Street, building, area…" /></div>
              <div><Label>Message / Special Instructions (optional)</Label><Textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Extra cheese, ring the bell twice…" /></div>
              <Button className="w-full" disabled={placing}>{placing ? "Placing order…" : "Order Now"}</Button>
              <p className="text-xs opacity-60 text-center">Payment is handled directly with the restaurant on delivery. Premium subscriptions use Stripe.</p>
            </form>
          </Card>
        </div>
      </div>

      <section className="mt-12 grid lg:grid-cols-[1fr_380px] gap-6 items-start">
        <div>
          <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-black">Reviews</h2>
          {(item.reviews || []).length === 0 ? <p className="opacity-70 mt-2">No reviews yet — be the first to rate this item.</p> : (
            <div className="mt-3 space-y-3">{item.reviews.map((rv, i) => (
              <Card key={i} className="p-4"><p className="flex items-center gap-1 font-bold text-sm">{rv.userName} <span className="inline-flex text-[#F2A81D]">{Array.from({ length: rv.rating }).map((_, j) => <Star key={j} size={13} fill="currentColor" />)}</span></p><p className="text-sm opacity-80 mt-1">{rv.text}</p></Card>
            ))}</div>
          )}
        </div>
        <Card className="p-5">
          <h3 className="font-[family-name:var(--font-fraunces)] text-xl font-black">Write a review</h3>
          <form onSubmit={submitReview} className="mt-3 space-y-3">
            <div><Label>Rating (1–5)</Label><Input type="number" min="1" max="5" value={review.rating} onChange={(e) => setReview({ ...review, rating: Number(e.target.value) })} /></div>
            <div><Label>Comment</Label><Textarea required value={review.text} onChange={(e) => setReview({ ...review, text: e.target.value })} /></div>
            <Button variant="secondary" className="w-full">Post Review</Button>
          </form>
        </Card>
      </section>
    </div>
  );
}
