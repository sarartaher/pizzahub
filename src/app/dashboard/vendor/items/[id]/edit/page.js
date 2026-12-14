"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { api } from "@/lib/api";
import ItemForm from "@/components/ItemForm";
export default function EditItem() {
  const { id } = useParams(); const [item, setItem] = useState(null); const [err, setErr] = useState("");
  useEffect(() => { api(`/api/menu-items/${id}`).then(setItem).catch((e) => setErr(e.message)); }, [id]); // eslint-disable-line
  if (err) return <p className="text-red-600">{err}</p>;
  if (!item) return <Loader2 className="animate-spin text-[#C1272D]" />;
  return <div><h1 className="font-[family-name:var(--font-fraunces)] text-3xl font-black">Edit Menu Item</h1><ItemForm itemId={id} initial={item} /></div>;
}
