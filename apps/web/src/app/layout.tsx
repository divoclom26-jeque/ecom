import type { Metadata } from "next";
import "./globals.css";
import { CartDrawer } from "@/components/cart/CartDrawer";

export const metadata: Metadata = {
  title: "NovaMart Enterprise | High-Performance E-Commerce Platform",
  description: "Next-generation large-scale e-commerce storefront powered by Next.js, PostgreSQL, MongoDB, and Redis.",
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
