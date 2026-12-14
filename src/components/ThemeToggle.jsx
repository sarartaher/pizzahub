"use client";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
export default function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => { const v = localStorage.getItem("ph_theme") === "dark"; setDark(v); document.documentElement.classList.toggle("dark", v); }, []);
  const toggle = () => { const v = !dark; setDark(v); localStorage.setItem("ph_theme", v ? "dark" : "light"); document.documentElement.classList.toggle("dark", v); };
  return <button onClick={toggle} aria-label="Toggle dark mode" className="h-10 w-10 grid place-items-center rounded-full hover:bg-[#C1272D]/10">{dark ? <Sun size={18} /> : <Moon size={18} />}</button>;
}
