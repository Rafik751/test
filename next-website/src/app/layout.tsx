import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import Layout from "../components/Layout";

const cairo = Cairo({
  subsets: ["latin", "arabic"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "موقعي الشخصي - مشاركة المحتوى والأفكار",
  description: "موقع شخصي لإدارة المحتوى والمقالات. مبني بتقنية Next.js ومستضاف على Cloudflare Pages",
  keywords: ["موقع شخصي", "مدونة", "مقالات", "إدارة المحتوى", "Next.js"],
  authors: [{ name: "المالك" }],
  creator: "المالك",
  publisher: "الموقع الشخصي",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'ar_SA',
    title: 'موقعي الشخصي - مشاركة المحتوى والأفكار',
    description: 'موقع شخصي لإدارة المحتوى والمقالات',
    siteName: 'موقعي الشخصي',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'موقعي الشخصي - مشاركة المحتوى والأفكار',
    description: 'موقع شخصي لإدارة المحتوى والمقالات',
  },
  verification: {
    google: 'your-google-site-verification',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body
        className={`${cairo.variable} font-cairo antialiased bg-gray-50 text-gray-900`}
      >
        <Layout>
          {children}
        </Layout>
      </body>
    </html>
  );
}
