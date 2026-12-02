import FAQ, { faqData } from '@/components/Faq/FAQ'
import CTA from '@/components/Home/CTA'
import Testimonials from '@/components/Home/Testimonials'
import FAQSchema from '@/components/seo/FAQSchema'
import React from 'react'

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQs | Orders, Payments & Customer Support | K-Wear Clothes",

  description:
    "Find answers to frequently asked questions about K-Wear Clothes, including orders, payments, shipping, delivery, returns, exchanges, and account support.",

  alternates: {
    canonical: "https://kwearclothes.com/faq",
  },

  openGraph: {
    title: "Frequently Asked Questions | K-Wear Clothes",

    description:
      "Need help shopping with K-Wear? Find answers about placing orders, payment methods, shipping, delivery tracking, returns, exchanges, and customer support.",

    url: "https://kwearclothes.com/faq",
    siteName: "K-Wear Clothes",

    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "K-Wear Clothes Frequently Asked Questions",
      },
    ],

    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "FAQs | K-Wear Clothes",
    description:
      "Get answers about K-Wear orders, payments, shipping, returns, and customer support.",
    images: ["/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },

  keywords: [
    "K-Wear FAQs",
    "K-Wear customer support",
    "clothing order questions",
    "payment information",
    "shipping and delivery",
    "clothing return policy",
    "K-Wear order tracking",
  ],
};

export default function page() {
  return (
    <>
      <FAQSchema faqs={faqData} />
      <FAQ />
      <Testimonials />
      <CTA />
    </>
  )
}
