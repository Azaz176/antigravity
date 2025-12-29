import type { Metadata } from "next";
import { Poppins, Open_Sans } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-open-sans",
});

export const metadata: Metadata = {
  title: "SCS Digital - #1 Influencer Marketing Agency",
  description:
    "SCS Digital - The number 1 influencer marketing solution. We bridge the gap between brands and influencers with a network of 300+ hand-picked influencers and 50M+ combined followers.",
  keywords: ["influencer marketing", "digital marketing", "social media", "brand partnerships", "SCS Digital"],
  authors: [{ name: "SCS Digital" }],
  openGraph: {
    title: "SCS Digital - #1 Influencer Marketing Agency",
    description: "Connecting brands to their target audience through influencer marketing.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${openSans.variable}`}>
      <body className="font-[var(--font-open-sans)] antialiased bg-[#181818] text-white">
        {children}
      </body>
    </html>
  );
}
