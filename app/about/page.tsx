import AboutHero from '@/components/About/AboutHero'
import OurStory from '@/components/About/OurStory'
import WhatYouFind from '@/components/About/WhatYouFind'
import CTA from '@/components/Home/CTA'
import Testimonials from '@/components/Home/Testimonials'
import JsonLd from '@/components/seo/JsonLD'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
  title: "everything about clothes collection ",
  description: "Explore clothes and more about K-Wear. We share our story through quality fashion, timeless styles, and designs made for every day. Make easy your daily life.",
  alternates: {
    canonical: "https://k-wear-clothes.vercel.app/about",
  },
  openGraph: {
    title: "About K-Wear Clothes | Our Story & Fashion Collection",

    description:
      "Explore the story behind K-Wear Clothes. Discover our approach to everyday fashion, quality clothing, comfortable styles, and affordable collections.",

    url: "https://k-wear-clothes.vercel.app/about",
    siteName: "K-Wear Clothes",

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "About K-Wear Clothes and our fashion collection",
      },
    ],

    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | K-Wear Clothes",
    description:
      "Learn about K-Wear Clothes, our brand story, fashion collections, and everyday styles.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
  },

  keywords: [
    "about K-Wear",
    "K-Wear Clothes",
    "fashion clothing collection",
    "affordable fashion",
    "everyday clothing",
    "K-Wear brand story",
  ],
}

const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "name": "About K-Wear Clothes",
  "url": "https://k-wear-clothes.vercel.app/about",
  "description": "Learn more about K-Wear Clothes, our clothing collections, our vision, and our commitment to style, comfort, and quality.",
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
      <JsonLd data={aboutSchema} />
      <AboutHero />
      <OurStory />
      <WhatYouFind />
      <Testimonials />
      <CTA />
    </>
  )
}
