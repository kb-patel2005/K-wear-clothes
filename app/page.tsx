import CTA from "@/components/Home/CTA";
import FeaturedProducts from "@/components/Home/FeaturedProducts";
import Landing from "@/components/Home/Landing";
import Testimonials from "@/components/Home/Testimonials";
import WhyChooseUs from "@/components/Home/WhyChooseUs";
import { Metadata } from "next";


export const metadata: Metadata = {
  title: "best & affortable clothes collection | k-wear clothes",
  description: "k-wear is selling best & budget friendly clothes, shoes, sunglasses, purse, belt, cap which are use in your daily life.we are provide best deal for you ",
  alternates: {
    canonical: "https://k-wear-clothes.vercel.app/",
  },

  openGraph: {
    title: "Affordable Fashion & Clothing Collection | K-Wear Clothes",

    description:
      "k-wear is selling best & budget friendly clothes, shoes, sunglasses, purse, belt, cap which are use in your daily life.we are provide best deal for you ",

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

export default function Home() {

  return (
    <>
      <Landing />
      <FeaturedProducts />
      <WhyChooseUs />
      <Testimonials />
      <CTA />
    </>
  );
}
