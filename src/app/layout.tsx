import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { BottomNav } from "../shared/components/BottomNav";

const displayFont = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

const bodyFont = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KhojKaam | Local Hiring Made Simple",
  description:
    "A minimal job platform for shopkeepers and helpers with smart matching.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light">
      <body className={`${displayFont.variable} ${bodyFont.variable}`}>
        <div className="app-shell min-h-screen">
          <div className="mx-auto flex min-h-screen w-full max-w-lg flex-col px-4 pb-28 pt-6">
            {children}
          </div>
          <BottomNav />
        </div>
      </body>
    </html>
  );
}
