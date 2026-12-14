"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Flame, Clock, ShieldCheck, Bike, Store, MousePointerClick, Pizza, ArrowRight } from "lucide-react";
import { api } from "@/lib/api";
import { CATEGORIES, FALLBACK_ITEMS, HERO_IMG } from "@/lib/data";
import MenuCard, { useFavorites } from "@/components/MenuCard";

const catImgs = {
  "Classic Pizzas": "photo-1574071318508-1cdbab80d002", "Vegetarian Pizzas": "photo-1513104890138-7c749659a591",
  "Meat Lovers": "photo-1565299624946-b28f40a0ae38", "Specialty / Gourmet Pizzas": "photo-1593560708920-61dd98c46a4e",
  "Sides & Appetizers": "photo-1571407970349-bc81e7e96d47", "Beverages & Desserts": "photo-1571115177098-24ec42ed204d",
};

export default function Home() {
  const [items, setItems] = useState([]);
  const { favs, toggle } = useFavorites();
  useEffect(() => { api("/api/menu-items?limit=6").then((d) => setItems((Array.isArray(d) && d.length ? d : FALLBACK_ITEMS).slice(0, 6))).catch(() => setItems(FALLBACK_ITEMS)); }, []);

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 py-14 lg:py-20 grid lg:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="font-[family-name:var(--font-fraunces)] font-black text-5xl sm:text-6xl leading-[1.05] text-[#2B1710] dark:text-[#FFF6E9]">Hot &amp; Fresh Pizza Delivered to Your Door</h1>
            <p className="mt-4 text-lg text-[#2B1710]/70 dark:text-white/70 max-w-xl">Wood-fired pies from the best local kitchens near you — browse real menus, pick your delivery time, and track your order from oven to door.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/menu" className="inline-flex items-center gap-2 rounded-full bg-[#C1272D] text-white font-bold px-8 py-3.5 hover:bg-[#9E1F24]">Explore Pizza Menu <ArrowRight size={18} /></Link>
              <Link href="/sign-up" className="inline-flex items-center rounded-full border-2 border-[#2B1710]/20 dark:border-white/25 font-bold px-8 py-3.5 hover:border-[#C1272D] hover:text-[#C1272D]">Open Your Restaurant</Link>
            </div>
            <div className="mt-8 flex gap-6 text-sm font-semibold">
              <span className="inline-flex items-center gap-1.5"><Clock size={16} className="text-[#E85D1F]" /> 30-min avg delivery</span>
              <span className="inline-flex items-center gap-1.5"><Flame size={16} className="text-[#E85D1F]" /> Straight from the oven</span>
              <span className="inline-flex items-center gap-1.5"><ShieldCheck size={16} className="text-[#2F7D4F]" /> Verified local vendors</span>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="relative mx-auto w-full max-w-lg">
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: "linear" }} className="rounded-full overflow-hidden border-8 border-white dark:border-[#2B1710] shadow-2xl aspect-square relative">
              <Image src={HERO_IMG} alt="Fresh wood-fired pizza" fill className="object-cover" priority />
            </motion.div>
            <div className="absolute -bottom-4 -left-2 sm:left-6 rounded-2xl bg-[#2B1710] text-white px-5 py-3 shadow-xl flex items-center gap-3">
              <Bike className="text-[#F2A81D]" /><div><p className="font-black leading-none">On its way hot</p><p className="text-xs text-white/70">Vendors accept, we deliver</p></div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div><h2 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-4xl font-black">Featured Menu Items</h2><p className="opacity-70 mt-1">Approved by our admins, loved by your neighbours.</p></div>
          <Link href="/menu" className="font-bold text-[#C1272D] inline-flex items-center gap-1">See all <ArrowRight size={16} /></Link>
        </div>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((it, i) => <motion.div key={it.id} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}><MenuCard item={it} favs={favs} onFav={toggle} /></motion.div>)}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10">
        <h2 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-4xl font-black">Pizza Categories</h2>
        <p className="opacity-70 mt-1">Start from a craving, we will handle the rest.</p>
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-3 gap-4">
          {CATEGORIES.map((c) => (
            <Link key={c} href={`/menu?category=${encodeURIComponent(c)}`} className="relative h-36 sm:h-44 rounded-3xl overflow-hidden group">
              <Image src={`https://images.unsplash.com/${catImgs[c]}?auto=format&fit=crop&w=800&q=80`} alt={c} fill className="object-cover group-hover:scale-105 transition duration-500" />
              <span className="absolute inset-0 bg-gradient-to-t from-[#2B1710]/85 via-transparent" />
              <span className="absolute bottom-3 left-4 text-white font-[family-name:var(--font-fraunces)] font-bold text-lg sm:text-xl">{c}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10">
        <h2 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-4xl font-black">Why Choose PizzaHub?</h2>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            [Store, "Real local restaurants", "Menus belong to actual neighbourhood kitchens — the same shops you would walk into."],
            [Clock, "Your delivery window", "Pick the date that works for your party, office lunch or lazy Sunday."],
            [ShieldCheck, "Reviewed before it is listed", "Admins approve every menu item before customers can order from it."],
            [Bike, "Direct vendor fulfilment", "The restaurant accepts your order and prepares it fresh — no mystery middlemen."],
          ].map(([Icon, t, d]) => (
            <div key={t} className="rounded-3xl border border-[#2B1710]/10 dark:border-white/10 bg-white dark:bg-[#241209] p-6"><Icon className="text-[#C1272D]" size={28} /><h3 className="font-bold text-lg mt-3">{t}</h3><p className="text-sm opacity-70 mt-1 leading-relaxed">{d}</p></div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 pb-16">
        <h2 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-4xl font-black">How PizzaHub Works</h2>
        <div className="mt-6 grid md:grid-cols-3 gap-5">
          {[
            [MousePointerClick, "Browse & choose", "Search by name and filter by category or area to find exactly the slice you want."],
            [Pizza, "Place your order", "Set your delivery date and address. The vendor confirms your order in their dashboard."],
            [Bike, "Accepted, baked, delivered", "Follow the status from Pending to Accepted — then it is hot, fresh and at your door."],
          ].map(([Icon, t, d]) => (
            <div key={t} className="rounded-3xl bg-[#2B1710] text-[#FFF6E9] p-6"><Icon className="text-[#F2A81D]" size={28} /><h3 className="font-[family-name:var(--font-fraunces)] font-bold text-xl mt-3">{t}</h3><p className="text-sm text-white/70 mt-1 leading-relaxed">{d}</p></div>
          ))}
        </div>
      </section>
    </>
  );
}
