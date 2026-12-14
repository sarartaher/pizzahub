import Link from "next/link";
import { XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
export default function CancelPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <XCircle size={56} className="mx-auto text-[#C1272D]" />
      <h1 className="font-[family-name:var(--font-fraunces)] text-4xl font-black mt-4">Payment Cancelled</h1>
      <p className="opacity-75 mt-2">No charge was made and your plan is unchanged. You can try again whenever you are ready.</p>
      <Link href="/dashboard/vendor/subscription"><Button className="mt-6">Back to Subscription</Button></Link>
    </div>
  );
}
