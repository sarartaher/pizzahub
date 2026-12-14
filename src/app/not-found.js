import Link from "next/link";
import { Button } from "@/components/ui/button";
export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-28 text-center">
      <p className="font-[family-name:var(--font-fraunces)] text-7xl font-black text-[#C1272D]">404</p>
      <h1 className="font-[family-name:var(--font-fraunces)] text-3xl font-black mt-2">That slice is gone</h1>
      <p className="opacity-70 mt-2">The page you are looking for does not exist or may have moved.</p>
      <Link href="/"><Button className="mt-6">Back to Home</Button></Link>
    </div>
  );
}
