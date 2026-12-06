import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import Providers from "./providers";
import JsonLd from "@/components/seo/JsonLD";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://k-wear-clothes.vercel.app"),
  title: {
    default: 'k-wear clothes',
    template: '%s | k-wear clothes',
  },
  verification: {
    google: "cU7vqLnHD8DNU_MMg_h4hWo65bREIttTKoAKMl7rYx0",
  },
  description: "k-wear is selling best & budget friendly clothes, shoes, sunglasses, purse, belt, cap which are use in your daily life.we are provide best deal for you ",
  alternates: {
    canonical: "https://k-wear-clothes.vercel.app/",
  },
  icons: {
    icon: [
      {
        url: "/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: "/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/favicon.ico",
        sizes: "any",
      },
    ],

    apple: [
      {
        url: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],

    other: [
      {
        rel: "android-chrome-192x192",
        url: "/android-chrome-192x192.png",
      },
      {
        rel: "android-chrome-512x512",
        url: "/android-chrome-512x512.png",
      },
    ],
  },

  manifest: "/site.webmanifest",
  openGraph: {
    title: "Affordable Fashion & Clothing Collection | K-Wear Clothes",
    description:
      "Discover stylish and affordable clothes, shoes, sunglasses, purses, belts, and caps. Shop everyday fashion at great prices with K-Wear Clothes.",
    url: "https://k-wear-clothes.vercel.app/",
    siteName: "K-Wear Clothes",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "K-Wear affordable fashion and clothing collection",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Affordable Fashion & Clothing | K-Wear Clothes",
    description:
      "Shop affordable clothes, shoes, sunglasses, purses, belts, and caps at K-Wear Clothes. Discover everyday fashion at great prices.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  keywords: [
    "clothing",
    "fashion",
    "men's wear",
    "women's wear",
    "trendy outfits",
    "premium apparel",
    "online clothing store",
    "K-Wear Clothes",
    "casual wear",
    "stylish fashion",
    "Afforable price"
  ],
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "K-Wear",
  url: "https://k-wear-clothes.vercel.app/",
  logo: "https://k-wear-clothes.vercel.app/logo.png",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full w-full flex flex-col">
        <main>
          <Providers>
            {/* <AuthCheck/> */}
            <JsonLd data={organizationSchema} />
            <Navbar />
            {children}
            <Footer />
          </Providers>
        </main>
      </body>
    </html>
  );
}
