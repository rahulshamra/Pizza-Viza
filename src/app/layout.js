import "@fontsource/anton";
import "@fontsource/work-sans";
import "@fontsource/jetbrains-mono";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StoreProvider from "@/store/StoreProvider";
import { AuthProvider } from "@/store/AuthContext";
import CartSync from "@/components/cart/CartSync";
export const metadata = {
  title: "PizaViza — wood-fired, ordered online",
  description: "Order pizza, burgers and more from PizaViza.",
  icons: {
    icon: "./favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={` font-body bg-char text-flour`}
      >
        <AuthProvider>
          <StoreProvider>
            <Navbar />
            <CartSync />
            <div className="menu-scroll overflow-x-hidden h-[calc(100vh-3.5rem-7vh)] w-full bg-char bg-crust bg-[size:20px_20px] flex-grow">
              <Toaster position="bottom-right" />
              {children}
            </div>
            <Footer />
          </StoreProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
