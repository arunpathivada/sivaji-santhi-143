import type { Metadata, Viewport } from "next";
import { Great_Vibes, Cormorant_Garamond, Noto_Sans_Telugu } from "next/font/google";
import "./globals.css";

const script = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-script",
  display: "swap",
});

const serif = Cormorant_Garamond({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const telugu = Noto_Sans_Telugu({
  weight: ["400", "500", "600", "700"],
  subsets: ["telugu"],
  variable: "--font-telugu",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sivaji ♥ Santhi — Wedding Invitation",
  description:
    "With the blessings of our elders, we invite you to the wedding of Sivaji & Santhi on Thursday, 20 August 2026 at Puthikapeta Village, Nellimarla Mandal, Vizianagaram District.",
  openGraph: {
    title: "Sivaji ♥ Santhi — Wedding Invitation",
    description:
      "Join us to celebrate the wedding of Sivaji & Santhi — 20 August 2026, Puthikapeta.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#7A1F2B",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${script.variable} ${serif.variable} ${telugu.variable}`}>
      <body className="font-serif antialiased">{children}</body>
    </html>
  );
}
