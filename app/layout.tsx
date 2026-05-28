import type { Metadata } from "next";
import { Space_Grotesk, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "SiteCommand — Mobile Surveillance Trailers | Los Angeles",
  description:
    "Rent or buy mobile surveillance trailers for construction sites, infrastructure projects, parking lots, and temporary field operations in Los Angeles.",
  keywords:
    "mobile surveillance trailer, construction site camera, jobsite monitoring, Los Angeles, rent surveillance trailer, buy surveillance trailer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${manrope.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full antialiased font-[family-name:var(--font-manrope)]">
        {children}
      </body>
    </html>
  );
}
