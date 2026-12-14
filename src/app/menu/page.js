"use client";
import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Search, Loader2, Pizza } from "lucide-react";
import { api } from "@/lib/api";
import { CATEGORIES, FALLBACK_ITEMS, LOCATIONS } from "@/lib/data";
import MenuCard, { useFavorites } from "@/components/MenuCard";
import { Input, Select } from "@/components/ui/fields";

function Browse() {
  const sp = useSearchParams();
  const [items, setItems] = useState([]); const [loading, setLoading] = useState(true); const [usingFallback, setUsingFallback] = useState(false);
  const [search, setSearch] = useState(sp.get("search") || ""); const [category, setCategory] = useState(sp.get("category") || ""); const [location, setLocation] = useState(""); const [sort, setSort] = useState("");
  const { favs, toggle } = useFavorites();

  useEffect(() => {
    setLoading(true);
    const qs = new URLSearchParams({ search, category, location, sort });
    api(`/api/menu-items?${qs}`).then((d) => { setItems(d); setUsingFallback(false); })
      .catch(() => { setItems(FALLBACK_ITEMS); setUsingFallback(true); })
      .finally(() => setLoading(false));
  }, [search, category, location, sort]);

  const visible = items.filter((i) =>
    (!search || i.itemName.toLowerCase().includes(search.toLowerCase())) &&
    (!category || i.category === category) &&
    (!location || i.location === location));
  if (sort === "price-asc") visible.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") visible.sort((a, b) => b.price - a.price);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="font-[family-name:var(--font-fraunces)] text-4xl font-black">Browse Menu</h1>
      <p className="opacity-70 mt-1">Every approved pizza, side and sweet from vendors on PizzaHub.</p>
      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative"><Search size={17} className="absolute left-3.5 top-3.5 opacity-50" /><Input className="pl-10" placeholder="Search by name…" value={search} onChange={(e) => setSearch(e.target.value)} /></div>
        <Select value={category} onChange={(e) => setCategory(e.target.value)}><option value="">All Categories</option>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</Select>
        <Select value={location} onChange={(e) => setLocation(e.target.value)}><option value="">All Locations</option>{LOCATIONS.map((l) => <option key={l}>{l}</option>)}</Select>
        <Select value={sort} onChange={(e) => setSort(e.target.value)}><option value="">Newest first</option><option value="price-asc">Price: Low to High</option><option value="price-desc">Price: High to Low</option></Select>
      </div>
      {usingFallback && <p className="mt-3 text-xs rounded-lg bg-[#F2A81D]/20 px-3 py-2">Showing sample menu — start the server and seed data to see live items.</p>}
      {loading ? <div className="py-24 grid place-items-center"><Loader2 className="animate-spin text-[#C1272D]" size={36} /></div>
        : visible.length === 0 ? (
          <div className="py-24 text-center"><Pizza size={40} className="mx-auto opacity-40" /><p className="mt-3 font-bold text-lg">Nothing matches that craving yet.</p><p className="opacity-70 text-sm">Try a different search, category or location.</p></div>
        ) : (
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{visible.map((it) => <MenuCard key={it.id} item={it} favs={favs} onFav={toggle} />)}</div>
        )}
    </div>
  );
}
export default function MenuPage() { return <Suspense><Browse /></Suspense>; }
