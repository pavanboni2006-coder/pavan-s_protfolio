import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Boni Pavan | Anti-Gravity 3D Portfolio",
  description: "Hyper-futuristic, 3D Anti-Gravity themed portfolio of Boni Pavan, a 3rd-year B.Tech IT student, developer, and AI/ML enthusiast from Vijayawada, AP.",
  keywords: ["Boni Pavan", "Portfolio", "Anti-Gravity Website", "B.Tech IT Student", "Vijayawada", "Java Developer", "Python Developer", "Three.js Portfolio"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
