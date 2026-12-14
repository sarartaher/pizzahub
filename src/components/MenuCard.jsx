"use client";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Store, Heart, Crown, Star } from "lucide-react";
import { money, cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export function useFavorites() {
  const [favs, setFavs] = useState([]);
  useEffect(() => { try { setFavs(JSON.parse(localStorage.getItem("ph_favs") || "[]")); } catch {} }, []);
  const toggle = (id) => {
    setFavs((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try { localStorage.setItem("ph_favs", JSON.stringify(next)); } catch {}
      toast.success(prev.includes(id) ? "Removed from favorites" : "Saved to favorites");
      return next;
    });
  };
  return { favs, toggle };
}

export default function MenuCard({ item, favs, onFav }) {
  const img = item.images?.[0] || "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80";
  const isFav = favs?.includes(item.id);
  const ratings = item.reviews?.length ? (item.reviews.reduce((a, r) => a + r.rating, 0) / item.reviews.length).toFixed(1) : null;
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl bg-white dark:bg-[#241209] border border-[#2B1710]/10 dark:border-white/10 shadow-sm hover:shadow-lg transition h-full">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image src={img} alt={item.itemName} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover group-hover:scale-105 transition duration-500" unoptimized={img.startsWith("data:")} />
        {item.vendor?.subscriptionPlan === "premium" && <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#F2A81D] text-[#2B1710] text-[11px] font-black px-2.5 py-1"><Crown size={12} /> Premium</span>}
        {onFav && <button onClick={() => onFav(item.id)} aria-label="Favorite" className={cn("absolute top-3 right-3 h-9 w-9 grid place-items-center rounded-full bg-white/90 shadow", isFav && "text-[#C1272D]")}><Heart size={17} fill={isFav ? "currentColor" : "none"} /></button>}
      </div>
      <div className="flex flex-col flex-1 p-4 gap-1.5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-[family-name:var(--font-fraunces)] font-bold text-lg leading-snug">{item.itemName}</h3>
          <span className="font-black text-[#C1272D] whitespace-nowrap">{money(item.price)}</span>
        </div>
        <p className="text-xs font-semibold text-[#E85D1F]">{item.category}</p>
        <p className="text-sm text-[#2B1710]/70 dark:text-white/70 line-clamp-2 flex-1">{item.description}</p>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs opacity-75 mt-1">
          <span className="inline-flex items-center gap-1"><MapPin size={13} />{item.location}</span>
          <span className="inline-flex items-center gap-1"><Store size={13} />{item.vendor?.businessName || item.vendor?.name || "PizzaHub Kitchen"}</span>
          {ratings && <span className="inline-flex items-center gap-1"><Star size={13} className="text-[#F2A81D]" fill="currentColor" />{ratings} ({item.reviews.length})</span>}
        </div>
        <Link href={`/menu/${item.id}`} className="mt-3 inline-flex justify-center rounded-full bg-[#C1272D] text-white font-semibold py-2.5 hover:bg-[#9E1F24]">View Details</Link>
      </div>
    </article>
  );
}
