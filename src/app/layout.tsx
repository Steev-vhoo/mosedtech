import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { Footer } from "@/components/Footer";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "MOS Careers — AI CV review, CV builder & mock interviews",
  description: "MOS Edtech: your unfair advantage to ignite the world. Get your CV reviewed, tailor it to any job and practise interviews with AI.",
  icons: { icon: "/mos-logo.png" },
};

export const viewport: Viewport = { themeColor: "#F7A21B" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <Header />
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 md:px-8 py-5 md:py-10 pb-24 md:pb-16">{children}</main>
        <Footer />
        <BottomNav />
      </body>
    </html>
  );
}
