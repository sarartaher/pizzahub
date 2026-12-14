"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { Card, Input, Select, Badge } from "@/components/ui/fields";
import { Button } from "@/components/ui/button";
import { fmtDate } from "@/components/dashboard";

export default function ManageUsers() {
  const [users, setUsers] = useState([]); const [search, setSearch] = useState(""); const [role, setRole] = useState("");
  const load = () => api(`/api/users?search=${encodeURIComponent(search)}&role=${role}`).then(setUsers).catch(() => setUsers([]));
  useEffect(() => { load(); }, [search, role]); // eslint-disable-line
  async function toggleBlock(u) {
    try { await api(`/api/users/${u.id}/block`, { method: "PATCH", body: { isBlocked: !u.isBlocked } }); toast.success(u.isBlocked ? "User unblocked" : "User blocked"); load(); }
    catch (e) { toast.error(e.message); }
  }
  return (
    <div>
      <h1 className="font-[family-name:var(--font-fraunces)] text-3xl font-black">Manage Users</h1>
      <div className="mt-4 grid sm:grid-cols-2 gap-3 max-w-xl">
        <Input placeholder="Search by name or email…" value={search} onChange={(e) => setSearch(e.target.value)} />
        <Select value={role} onChange={(e) => setRole(e.target.value)}><option value="">All roles</option><option value="customer">Customer</option><option value="vendor">Vendor</option><option value="admin">Admin</option></Select>
      </div>
      <div className="mt-5 space-y-3">{users.map((u) => (
        <Card key={u.id} className="p-4 flex flex-wrap items-center gap-3 justify-between">
          <div className="flex items-center gap-3 min-w-0">
            {u.image ? <img src={u.image} alt="" className="h-11 w-11 rounded-full object-cover" /> : <span className="h-11 w-11 rounded-full bg-[#E85D1F] text-white grid place-items-center font-bold">{(u.name || "?")[0]}</span>}
            <div className="min-w-0"><p className="font-bold truncate">{u.name} {u.businessName && <span className="opacity-60 font-normal">· {u.businessName}</span>}</p><p className="text-sm opacity-70 truncate">{u.email} · joined {fmtDate(u.createdAt)}</p></div>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Badge className="bg-[#C1272D]/10 text-[#C1272D] capitalize">{u.role}</Badge>
            {u.subscriptionPlan === "premium" && <Badge className="bg-[#F2A81D]/30 text-[#8a6103]">Premium</Badge>}
            {u.isBlocked && <Badge className="bg-red-100 text-red-700">Blocked</Badge>}
            {u.role !== "admin" && <Button size="sm" variant="outline" onClick={() => toggleBlock(u)}>{u.isBlocked ? "Unblock" : "Block"}</Button>}
          </div>
        </Card>
      ))}{users.length === 0 && <p className="opacity-70">No users match.</p>}</div>
    </div>
  );
}
