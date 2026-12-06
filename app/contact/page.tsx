import Contact from '@/components/Contact/Contact'
import CTA from '@/components/Home/CTA'
import Testimonials from '@/components/Home/Testimonials'
import JsonLd from '@/components/seo/JsonLD';
import { Metadata } from 'next';
import React from 'react'

export const metadata: Metadata = {
  title: "k-wear community provide contact support ",
  description: "any type of product related query then contact to us and join with us and share your query with k-wear community they are provide desirable answer to you.",
  alternates: {
    canonical: "https://k-wear-clothes.vercel.app/contact",
  },
  openGraph: {
    title: "Contact K-Wear Clothes | Customer Support",
    description:
      "Have questions about our clothing collections or orders? Contact K-Wear Clothes and get support from our team.",

    url: "https://k-wear-clothes.vercel.app/contact",
    siteName: "K-Wear Clothes",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Contact K-Wear Clothes Customer Support",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Contact K-Wear Clothes",
    description:
      "Connect with K-Wear Clothes for product queries and customer support.",
    images: ["/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },

  keywords: [
    "contact K-Wear",
    "K-Wear customer support",
    "K-Wear clothes",
    "clothing customer service",
    "product queries",
    "K-Wear community",
  ],
};

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "name": "Contact K-Wear Clothes",
  "url": "https://k-wear-clothes.vercel.app/contact",
  "description": "Contact K-Wear Clothes for assistance with products, orders, payments, shipping, returns, and customer support.",
  "mainEntity": {
    "@type": "Organization",
    "name": "K-Wear Clothes",
    "url": "https://k-wear-clothes.vercel.app",
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "customer support",
      "availableLanguage": ["English", "Hindi"]
    }
  }
};

export default function page() {
  return (
    <main>
      <JsonLd data={contactSchema} />
      <Contact />
      <Testimonials />
      <CTA />
    </main>
  )
}
