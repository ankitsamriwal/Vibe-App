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
  title: "UAE Payroll Assistant | AI-Powered HR & Payroll Help",
  description: "Get instant answers to your UAE payroll, HR, and compliance questions. Expert guidance for DMCC, JAFZA, DIFC, ADGM, and mainland companies.",
  keywords: ["UAE payroll", "HR software", "WPS compliance", "gratuity calculator", "DMCC", "JAFZA", "DIFC", "ADGM"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
