import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StockUp — The Revolution of Food Distribution",
  description:
    "StockUp brings the local market closer to the people. Browse, compare, and get the best food deals.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
