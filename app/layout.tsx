import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://digital-tasbeeh-eta.vercel.app"),
  title: { default: "Digital Tasbeeh | Online Tasbeeh Counter ", template: "%s | Digital Tasbeeh Online" },

  description: " Digital Tasbeeh is a beautiful, simple and accessible web-based dhikr counter for everyday use. It allows users to customize dhikr names, set targets, and save their progress with a clean, responsive interface.",

  applicationName: "Digital Tasbeeh | Online Tasbih ",
  authors: [{ name: "Mohammad Faizan Ansari " }],

  creator: "Mohammad Faizan Ansari ",

  publisher: "Mohammad Faizan Ansari ",

  keywords: ["Digital Tasbeeh", "Digital Tasbih", "Online Tasbeeh", "Online Tasbih", "Online Tasbeeh Counter", "Online Counter", "Tasbeeh", "Tasbih", "Online Dhikr"],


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

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://digital-tasbeeh-eta.vercel.app",
    siteName: "Digital Tasbeeh Counter",
    title: "Digital Tasbeeh | Online Tasbeeh Counter",
    description:
      "Count you dhikr  , Pray every day  , An interactive way of dhikr ",
    images: [
      {
        url: "/images/tasbeeh.webp",
        width: 1200,
        height: 630,
        alt: "Digital Tasbeeh - Dhikr Counter ",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Digital Tasbeeh | Dhikr Counter",
    description: "Morden and Interactive way of dhikr , Interactive UI, and dhikr Counter .",
    images: ["/images/tasbeeh.webp"],
  },

  icons: {
    icon: "/favicon.ico",
  },
  verification: {
    google: "google698606b931397f10.html",
  },
};



export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
