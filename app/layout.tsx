import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/header";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "pday — seus pagamentos do mês",
  description: "Calendário de contas e pagamentos recorrentes.",
};

export const viewport: Viewport = {
  themeColor: "#eef2ff",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="mx-auto flex min-h-dvh w-full max-w-md flex-col bg-indigo-50/60 shadow-[0_0_40px_rgba(79,70,229,0.08)] sm:border-x sm:border-indigo-100">
        <Header />
        {children}
      </body>
    </html>
  );
}
