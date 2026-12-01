import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.adipalko.com"),
  title: "Adi Palkovic — Portfolio",
  description:
    "Personal AI projects by Adi Palkovic — operations and technology leader, Industrial Engineer and MBA.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Adi Palkovic — Portfolio",
    description: "AI agents, tools and experiments built by Adi Palkovic.",
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Adi Palkovic — Portfolio",
    description: "AI agents, tools and experiments built by Adi Palkovic.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        {children}
      </body>
    </html>
  );
}
