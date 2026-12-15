import "@fontsource/anton";
import "@fontsource/work-sans";
import "@fontsource/jetbrains-mono";
import "./globals.css";
import StoreProvider from "@/store/StoreProvider";
import { AuthProvider } from "@/store/AuthContext";
import AppChrome from "@/components/layout/AppChrome";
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
        className="font-body flex min-h-dvh flex-col bg-char text-flour"
      >
        <AuthProvider>
          <StoreProvider>
            <AppChrome>{children}</AppChrome>
          </StoreProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
