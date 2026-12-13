import SignIn from '@/components/SignIn/SignIn'
import { Metadata } from 'next';
import React, { Suspense } from 'react'

export const metadata: Metadata = {
  title: "create your free account with k-wear",
  description: "create free account with K-Wear clothes and start your shopping. K-Wear Clothes account to manage orders, view  purchase history, enjoy seamless shopping.",
  openGraph: {
    title: "create your free account with k-wear | k-wear clothes",
    description: "create free account with K-Wear clothes and start your shopping. K-Wear Clothes account to manage orders, view  purchase history, enjoy seamless shopping.",
    url: "https://k-wear-clothes.vercel.app/signin",
    siteName: "K-Wear Clothes",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "K-wear clothes collection",

      }],
    locale: "in",
    type: "website"
  }
};

export default function page() {
  return (
    <>
      <Suspense fallback={<p>Loading SignIn...</p>}>
        <SignIn />
      </Suspense>
    </>
  )
}
