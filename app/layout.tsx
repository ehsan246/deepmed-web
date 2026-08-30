import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://deepmedbd.org"),
  title: {
    default: "DeepMed - We Implement ICT in Health Industry",
    template: "%s | DeepMed",
  },
  description:
    "DeepMed pioneers the fusion of cutting-edge ICT with healthcare, improving patient outcomes and streamlining medical processes through innovative digital solutions.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://deepmedbd.org",
    siteName: "DeepMed",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}