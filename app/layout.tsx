import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "HoLy Bake - ขนมอร่อย มีคุณภาพ ไร้ไขมันทรานส์",
  description: "HoLy Bake - Quality desserts and healthy snacks. EST. 2017. Faith, Hope, Love. ขนมอร่อย มีคุณภาพ ไร้ไขมันทรานส์ ผลิตภัณฑ์เพื่อสุขภาพ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <head>
        <link rel="icon" href="/images/logo.jpg" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
