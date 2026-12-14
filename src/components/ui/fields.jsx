import { cn } from "@/lib/utils";
export function Label({ className, ...p }) { return <label className={cn("block text-sm font-semibold mb-1.5", className)} {...p} />; }
const base = "w-full rounded-xl border-2 border-[#2B1710]/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#C1272D] dark:bg-[#241209] dark:border-white/15 dark:text-white";
export function Input({ className, ...p }) { return <input className={cn(base, className)} {...p} />; }
export function Textarea({ className, ...p }) { return <textarea className={cn(base, "min-h-24", className)} {...p} />; }
export function Select({ className, ...p }) { return <select className={cn(base, className)} {...p} />; }
export function Badge({ className, children }) {
  return <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide", className)}>{children}</span>;
}
export function Card({ className, ...p }) { return <div className={cn("rounded-2xl border border-[#2B1710]/10 bg-white dark:bg-[#241209] dark:border-white/10 shadow-[0_2px_16px_rgba(43,23,16,0.06)]", className)} {...p} />; }
