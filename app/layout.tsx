import type { Metadata } from "next";
import {
  Playfair_Display,
  Dancing_Script,
  Roboto_Mono,
} from "next/font/google";
import "./globals.css";

// 1. Font cho Tiêu đề (Serif)
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

// 2. Font cho Chữ viết tay (Handwriting)
const dancingScript = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing",
  display: "swap",
});

// 3. Font cho Cây thông (Monospace)
const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  variable: "--font-roboto-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Giáng Sinh An Lành 🎄",
  description: "Gửi lời yêu thương mùa Giáng Sinh",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${dancingScript.variable} ${robotoMono.variable} antialiased bg-slate-900 text-slate-100`}
      >
        {children}
      </body>
    </html>
  );
}
