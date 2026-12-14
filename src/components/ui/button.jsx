import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
const variants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1272D]/50 disabled:opacity-50 disabled:pointer-events-none h-11 px-6", {
  variants: {
    variant: {
      default: "bg-[#C1272D] text-white hover:bg-[#9E1F24] shadow-sm",
      secondary: "bg-[#2B1710] text-[#FFF6E9] hover:bg-[#44251A]",
      outline: "border-2 border-[#2B1710]/20 bg-transparent hover:border-[#C1272D] hover:text-[#C1272D] dark:border-white/25 dark:text-white",
      ghost: "hover:bg-[#C1272D]/10",
      gold: "bg-[#F2A81D] text-[#2B1710] hover:bg-[#d9930f]",
    },
    size: { default: "h-11 px-6", sm: "h-9 px-4 text-xs", lg: "h-12 px-8 text-base", icon: "h-10 w-10 px-0" },
  },
  defaultVariants: { variant: "default", size: "default" },
});
export function Button({ className, variant, size, asChild, ...props }) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(variants({ variant, size }), className)} {...props} />;
}
