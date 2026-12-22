
import type { Metadata } from "next";
import { Geist, Geist_Mono, Cinzel, Allura } from "next/font/google";

import "./globals.css";

import TopLoader from "@/components/general/topLoader";
import WhatsAppButton from "@/components/whatsapp/whatsAppButton";
import ReactQueryProvider from "@/providers/reactQueryProvider";

export const dynamic = "force-dynamic";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

const allura = Allura({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-allura",
  display: "swap",
});

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Cosmogenix | Advanced Skincare & Dermatology",
    template: "%s | Cosmogenix",
  },
  description:
    "Discover expert-led skincare and dermatology treatments at Cosmogenix.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`
        h-full
        ${cinzel.variable}
        ${allura.variable}
        ${geistSans.variable}
        ${geistMono.variable}
        scrollable-content
      `}
    >
      <body className="min-h-screen flex flex-col antialiased">
        <ReactQueryProvider>
          <TopLoader />

          <main className="grow">{children}</main>

          <WhatsAppButton />
        </ReactQueryProvider>
      </body>
    </html>
  );
}
