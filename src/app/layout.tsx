import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Toaster } from "react-hot-toast";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import RouteProgress from "@/components/layout/RouteProgress";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "PixelMart | Digital Product Marketplace",
    template: "%s | PixelMart",
  },
  description:
    "Discover, buy and download website templates, UI kits, source code, graphics, e-books and more from independent creators.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <RouteProgress />
        <CartProvider>
          <WishlistProvider>{children}</WishlistProvider>
        </CartProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#12121f",
              color: "#ececf5",
              border: "1px solid #2a2a42",
            },
          }}
        />
      </body>
    </html>
  );
}