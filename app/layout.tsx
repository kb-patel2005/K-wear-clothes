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
  metadataBase: new URL("https://your-domain.com"),
  title: {
    default: 'k-wear clothes',
    template: '%s | k-wear clothes',
  },
  description: "k-wear is selling best & budget friendly clothes, shoes, sunglasses, purse, belt, cap which are use in your daily life.we are provide best deal for you ",
  alternates: {
    canonical: "https://kwearclothes.com/",
  },
  openGraph: {
    title: "Affordable Fashion & Clothing Collection | K-Wear Clothes",
    description:
      "Discover stylish and affordable clothes, shoes, sunglasses, purses, belts, and caps. Shop everyday fashion at great prices with K-Wear Clothes.",
    url: "https://kwearclothes.com/",
    siteName: "K-Wear Clothes",
    images: [
      {
        url: "/og-image.jpg",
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
    images: ["/og-image.jpg"],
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
  url: "https://www.yourdomain.com",
  logo: "https://www.yourdomain.com/logo.png",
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
