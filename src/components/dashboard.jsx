"use client";
import { money, fmtDate } from "@/lib/utils";
import { Badge, Card } from "@/components/ui/fields";

export function StatCards({ stats }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map(([label, value, accent]) => (
        <Card key={label} className="p-4 sm:p-5">
          <p className="text-xs font-bold uppercase tracking-wide opacity-60">{label}</p>
          <p className="font-[family-name:var(--font-fraunces)] text-3xl font-black mt-1" style={{ color: accent || "#C1272D" }}>{value}</p>
        </Card>
      ))}
    </div>
  );
}
export const statusColor = (s) => ({
  pending: "bg-[#F2A81D]/25 text-[#8a6103] dark:text-[#F2A81D]",
  approved: "bg-[#2F7D4F]/15 text-[#2F7D4F]",
  accepted: "bg-[#2F7D4F]/15 text-[#2F7D4F]",
  rejected: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-200",
  inactive: "bg-black/10 text-black/60 dark:bg-white/10 dark:text-white/60",
  cancelled: "bg-black/10 text-black/60 dark:bg-white/10 dark:text-white/60",
  paid: "bg-[#2F7D4F]/15 text-[#2F7D4F]",
}[s] || "bg-black/10");
export function StatusBadge({ s }) { return <Badge className={statusColor(s)}>{s}</Badge>; }
export function OrderTimeline({ status }) {
  const steps = ["pending", "accepted"];
  return (
    <div className="flex items-center gap-2 mt-3 text-xs font-semibold">
      {["Pending", "Accepted / Rejected", "Cancelled"].map((l, i) => (
        <span key={l} className="flex items-center gap-2"><span className={`h-6 w-6 grid place-items-center rounded-full ${i === 0 || (i === 1 && status === "accepted") || (i === 2 && status === "cancelled") ? "bg-[#C1272D] text-white" : "bg-black/10 dark:bg-white/15"}`}>{i + 1}</span>{l}{i < 2 && <span className="w-6 h-0.5 bg-black/15" />}</span>
      ))}
      <span className="ml-2 capitalize">(current: {status})</span>
    </div>
  );
}
export function EmptyState({ title, hint }) {
  return <Card className="p-10 text-center"><p className="font-[family-name:var(--font-fraunces)] text-xl font-black">{title}</p><p className="opacity-70 text-sm mt-1">{hint}</p></Card>;
}
export { money, fmtDate };
