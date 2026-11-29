import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NovaMart Operations Portal | Enterprise Commerce Management",
  description: "Operations, order fulfillment, and catalog inventory control system.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#090d16] text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
