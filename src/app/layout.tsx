import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Toaster } from "react-hot-toast";
import { CartProvider } from "@/context/CartContext";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import { WishlistProvider } from "@/context/WishlistContext";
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
        <CartProvider>{children}</CartProvider>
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
        <CartProvider>
  <WishlistProvider>{children}</WishlistProvider>
</CartProvider>
      </body>
    </html>
  );
}