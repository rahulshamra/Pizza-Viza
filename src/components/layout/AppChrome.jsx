"use client";

import { usePathname } from "next/navigation";
import { Toaster } from "react-hot-toast";
import CartSync from "@/components/cart/CartSync";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";

export default function AppChrome({ children }) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");

  return (
    <>
      {!isAdminRoute && <Navbar />}
      {!isAdminRoute && <CartSync />}
      <div className="menu-scroll min-h-0 w-full flex-1 overflow-x-hidden bg-char bg-crust bg-[size:20px_20px]">
        <Toaster position="bottom-right" />
        {children}
      </div>
      {!isAdminRoute && <Footer />}
    </>
  );
}
