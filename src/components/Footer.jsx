import Link from "next/link";
import { Pizza, Mail, Phone, MapPin, Facebook, Instagram, Youtube } from "lucide-react";
function XLogo({ size = 16 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-label="X"><path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93zm-1.29 19.5h2.04L6.49 3.24H4.3z"/></svg>;
}
export default function Footer() {
  return (
    <footer className="bg-[#2B1710] text-[#FFF6E9] mt-16">
      <div className="mx-auto max-w-7xl px-4 py-12 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 font-[family-name:var(--font-fraunces)] text-2xl font-black text-[#F2A81D]"><span className="h-9 w-9 grid place-items-center rounded-full bg-[#C1272D] text-white"><Pizza size={20} /></span>PizzaHub</div>
          <p className="mt-3 text-sm text-white/70 leading-relaxed">Local pizza shops, wood-fired and fast. Discover menus near you and get hot pizza delivered on your schedule.</p>
          <div className="mt-4 flex gap-3">
            <a href="#" aria-label="Facebook" className="hover:text-[#F2A81D]"><Facebook size={18} /></a>
            <a href="#" aria-label="Instagram" className="hover:text-[#F2A81D]"><Instagram size={18} /></a>
            <a href="#" aria-label="X" className="hover:text-[#F2A81D]"><XLogo /></a>
            <a href="#" aria-label="YouTube" className="hover:text-[#F2A81D]"><Youtube size={18} /></a>
          </div>
        </div>
        <div><h4 className="font-bold mb-3">Explore</h4><ul className="space-y-2 text-sm text-white/70"><li><Link href="/" className="hover:text-[#F2A81D]">Home</Link></li><li><Link href="/menu" className="hover:text-[#F2A81D]">Browse Menu</Link></li><li><Link href="/sign-up" className="hover:text-[#F2A81D]">Become a Vendor</Link></li></ul></div>
        <div><h4 className="font-bold mb-3">Account</h4><ul className="space-y-2 text-sm text-white/70"><li><Link href="/sign-in" className="hover:text-[#F2A81D]">Sign In</Link></li><li><Link href="/dashboard/customer" className="hover:text-[#F2A81D]">My Orders</Link></li><li><Link href="/dashboard/profile" className="hover:text-[#F2A81D]">Profile Settings</Link></li></ul></div>
        <div><h4 className="font-bold mb-3">Contact</h4><ul className="space-y-2 text-sm text-white/70"><li className="flex gap-2"><Mail size={16} /> hello@pizzahub.app</li><li className="flex gap-2"><Phone size={16} /> +1 (555) 010-PIZZA</li><li className="flex gap-2"><MapPin size={16} /> 12 Oven Lane, Downtown</li></ul></div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-sm text-white/50">© {new Date().getFullYear()} PizzaHub. All rights reserved.</div>
    </footer>
  );
}
