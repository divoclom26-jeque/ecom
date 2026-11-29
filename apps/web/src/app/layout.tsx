import type { Metadata } from "next";
import "./globals.css";
import { CartDrawer } from "@/components/cart/CartDrawer";

export const metadata: Metadata = {
  title: "NovaMart | India's Custom Tailoring & Masterji Marketplace",
  description: "Connect with verified neighborhood master tailors and boutiques across India. Custom designer blouses, bespoke suits, and festive kurtas with 100% fit guarantee.",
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
