import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "02ai — Learn AI. Build Leverage.",
  description:
    "Practical AI literacy for everyone. Learn how to use AI (especially Claude + Claude Code) as leverage so you don't get left behind.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-brand-white text-brand-gray-800 leading-relaxed">
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
