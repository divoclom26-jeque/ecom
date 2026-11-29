import type { Metadata } from "next";
import "./globals.css";
import { CartDrawer } from "@/components/cart/CartDrawer";

export const metadata: Metadata = {
  title: "NovaMart | Premium Online Shopping Destination",
  description: "Discover curated high-performance electronics, fashion, and lifestyle essentials with fast shipping and 100% genuine products.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col justify-between">
        {children}
        <CartDrawer />
      </body>
    </html>
  );
}
