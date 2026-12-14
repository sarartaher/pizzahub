import { Fraunces, DM_Sans } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", weight: ["600", "700", "900"] });
const dm = DM_Sans({ subsets: ["latin"], variable: "--font-dm" });

export const metadata = { title: "PizzaHub — Hot & Fresh Pizza Delivered", description: "Discover local pizza shops, browse menus and order hot, fresh pizza." };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dm.variable}`} suppressHydrationWarning>
      <body className="min-h-screen flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}
