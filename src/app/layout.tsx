import type { Metadata } from "next";
import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import FloatingSocialMedia from "../components/FloatingSocialMedia";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sweetbaby.ph"),

  title: {
    default: "Sweet Baby Philippines | Premium Baby Essentials",
    template: "%s | Sweet Baby Philippines",
  },

  description:
    "Sweet Baby Philippines provides premium baby essentials including diapers, wipes, baby care products, and other trusted necessities designed for your baby's comfort, protection, and everyday care.",

  applicationName: "Sweet Baby Philippines",

  keywords: [
    "Sweet Baby",
    "Sweet Baby Philippines",
    "Baby Essentials",
    "Baby Diapers",
    "Baby Wipes",
    "Premium Diapers",
    "Baby Care",
    "Infant Care",
    "Newborn Essentials",
    "Toddler Care",
    "Philippines",
  ],

  authors: [
    {
      name: "Sweet Baby Philippines",
      url: "https://sweetbaby.ph",
    },
  ],

  creator: "Sweet Baby Philippines",
  publisher: "Sweet Baby Philippines",
  category: "Shopping",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  alternates: {
    canonical: "/",
  },

  referrer: "origin-when-cross-origin",

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  openGraph: {
    type: "website",
    locale: "en_PH",
    url: "https://sweetbaby.ph",
    siteName: "Sweet Baby Philippines",
    title: "Sweet Baby Philippines | Premium Baby Essentials",
    description:
      "Discover trusted baby diapers, wipes, and essential baby care products for every stage of your little one's journey.",

    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Sweet Baby Philippines",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Sweet Baby Philippines | Premium Baby Essentials",
    description:
      "Premium baby essentials trusted by Filipino families.",

    images: ["/og-image.jpg"],
    creator: "@sweetbabyph", // Remove if no Twitter/X account
  },

  icons: {
    icon: [
      { url: "/favicon.png" },
      { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      {
        url: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
    shortcut: "/favicon.png",
  },

  verification: {
    // Add these when available
    // google: "GOOGLE_VERIFICATION_CODE",
    // other: {
    //   "facebook-domain-verification": "FACEBOOK_VERIFICATION_CODE",
    // },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Background */}
        <div className="fixed inset-0 -z-10">
          <Image
            src="/background.jpg"
            alt=""
            fill
            priority
            className="object-cover"
          />
          {/* Soft wash so content stays readable over the photo */}
          <div className="absolute inset-0 bg-white/60" />
        </div>
        <Navigation />
        {children}
        <Footer />
        <FloatingSocialMedia />
      </body>
    </html>
  );
}