import ItemForm from "@/components/ItemForm";
export default function AddItem() {
  return <div><h1 className="font-[family-name:var(--font-fraunces)] text-3xl font-black">Add Menu Item</h1><p className="opacity-70 mt-1">New items start as Pending until an admin approves them.</p><ItemForm /></div>;
}
