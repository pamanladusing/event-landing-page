import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { eventConfig } from "@/data/config";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: eventConfig.title,
  description: eventConfig.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
