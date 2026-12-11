import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import Header from '../../components/Header'
import Sidebar from "../../components/Sidebar";
import AppShell from "@/components/AppShell";
import { Providers } from "@/components/Providers";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

export const metadata: Metadata = {
  title: "EduPay",
  description: "EduPay - education platform",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <Providers>
        <body className="container">
          <AppShell>{children}</AppShell>
        </body>
      </Providers>
    </html>
  );
}
