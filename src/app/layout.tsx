import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "OPTIC OHM — A World of Three Zeros",
  description:
    "A cinematic interactive simulation of the Three Zero ecosystem — Zero Poverty, Zero Unemployment, Zero Net Carbon Emissions. Based on the philosophy of Nobel Laureate Muhammad Yunus.",
  keywords: [
    "OPTIC OHM",
    "Three Zeros",
    "Muhammad Yunus",
    "Zero Poverty",
    "Zero Unemployment",
    "Zero Carbon",
    "Sustainability",
    "Social Business",
    "Green Energy",
    "AI Ecosystem",
  ],
  authors: [{ name: "OPTIC OHM Team" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "OPTIC OHM — A World of Three Zeros",
    description:
      "Interactive simulation of the Three Zero ecosystem: Zero Poverty, Zero Unemployment, Zero Net Carbon Emissions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#050510] text-white`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
