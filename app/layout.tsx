import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { DevzzBadge } from "@/components/devzz-badge";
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
  title: "Srta. Kim Korean Food | 1º Restaurante Coreano do Pará",
  description:
    "Viva a verdadeira experiência coreana sem sair do Pará. Culinary coreana autêntica, K-Pop, Doramas e um ambiente imersivo em Ananindeua - PA. Terça a Domingo, 18h às 23h30.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <script src="/__devtools-bridge.js" async />
        <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <DevzzBadge />
      </body>
    </html>
  );
}
