import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import MobileTaskbar from "@/components/MobileTaskbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "FLEXORA | Modern E-Commerce",
  description: "Next-gen cinematic e-commerce platform.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-gray-900`}
        suppressHydrationWarning
      >
        <CartProvider>
          <Navbar />
          <main className="min-h-screen">
            {children}
          </main>
          <MobileTaskbar />
        </CartProvider>
      </body>
    </html>
  );
}
