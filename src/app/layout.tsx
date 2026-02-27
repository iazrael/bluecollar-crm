import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "蓝领掌柜 - 蓝领工人的专属 CRM",
  description: "一个 App 搞定客户、预约、收款",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <nav className="border-b bg-white sticky top-0 z-50">
          <div className="container mx-auto px-4 py-3 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 font-bold text-lg">
              🛠️ 蓝领掌柜
            </Link>
            <div className="flex gap-4 text-sm">
              <Link href="/customers" className="hover:text-blue-600">客户</Link>
              <Link href="/appointments" className="hover:text-blue-600">预约</Link>
              <Link href="/orders" className="hover:text-blue-600">订单</Link>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
