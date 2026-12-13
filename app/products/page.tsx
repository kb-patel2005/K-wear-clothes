import ProductListing from '@/components/Product/ProductListing'
import JsonLd from '@/components/seo/JsonLD';
import { Metadata } from 'next';
import React from 'react'

export const metadata: Metadata = {
  title: "best & affortable clothes collection ",
  description: "k-wear is selling best & budget friendly clothes, shoes, sunglasses, purse, belt, cap which are use in your daily life.we are provide best deal for you ",
  alternates: {
    canonical: "https://k-wear-clothes.vercel.app/products",
  },

  openGraph: {
    title: "Affordable Fashion & Clothing Collection | K-Wear Clothes",

    description:
      "k-wear is selling best & budget friendly clothes, shoes, sunglasses, purse, belt, cap which are use in your daily life.we are provide best deal for you ",

    url: "https://k-wear-clothes.vercel.app/products",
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
      "k-wear is selling best & budget friendly clothes, shoes, sunglasses, purse, belt, cap which are use in your daily life.we are provide best deal for you ",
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

const productPageSchema = {
  "@context": "https://schema.org",
  "@type": "webpage",
  "name": "K-Wear Clothes affortable products",
  "url": "https://k-wear-clothes.vercel.app/products",
  "description": "k-wear is selling best & budget friendly clothes, shoes, sunglasses, purse, belt, cap which are use in your daily life.we are provide best deal for you ",
  "isPartOf": {
    "@type": "WebSite",
    "name": "K-Wear Clothes",
    "url": "https://k-wear-clothes.vercel.app"
  },
  "about": {
    "@type": "Organization",
    "name": "K-Wear Clothes",
    "url": "https://k-wear-clothes.vercel.app"
  }
};

export default function page() {

  return (
    <>
      <JsonLd data={productPageSchema} />
      <ProductListing />
    </>
  )
}