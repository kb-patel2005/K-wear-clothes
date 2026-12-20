import CTA from "@/components/Home/CTA";
import FeaturedProducts from "@/components/Home/FeaturedProducts";
import Landing from "@/components/Home/Landing";
import Testimonials from "@/components/Home/Testimonials";
import WhyChooseUs from "@/components/Home/WhyChooseUs";
import JsonLd from "@/components/seo/JsonLD";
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
    "T-shirt for men",
    "shirts for men",
    "Shoes for men",
    "mens hoodies",
    "shoes for women",
    "K-Wear Clothes",
    "jeans for men",
    "jeans",
    "online shopping for clothes",
    "sunglasses",
    "watches",
    "trending outfits",
    "stylish fashion",
    "Afforable price",
  ],

};

// const homePageSchema = {
//   "@context": "https://schema.org",
//   "@type": "HomePage",
//   "name": "K-Wear Clothes best and affortable collection",
//   "url": "https://k-wear-clothes.vercel.app/",
//   "description": "k-wear is selling best & budget friendly clothes, shoes, sunglasses, purse, belt, cap which are use in your daily life.we are provide best deal for you ",
//   "isPartOf": {
//     "@type": "WebSite",
//     "name": "K-Wear Clothes",
//     "url": "https://k-wear-clothes.vercel.app"
//   },
//   "about": {
//     "@type": "Organization",
//     "name": "K-Wear Clothes",
//     "url": "https://k-wear-clothes.vercel.app"
//   }
// };

//  {
//     id: 7,
//     title: "Men's Cotton Cargo Pants | Stylish Casual Trousers for Men | Relaxed Fit Multi Pocket Cargo Trousers | Drawstring Waist Pant | Comfortable Lower for Men",
//     description:
//       "", category: "pants",
//     tag: "Casual Trousers",
//     originalPrice: 4999,
//     discountPrice: 779,
//     images: [
//         "https://m.media-amazon.com/images/I/71bzGBvAlZL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
//         "https://m.media-amazon.com/images/I/516xx1McoDL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
//         "https://m.media-amazon.com/images/I/51sZdwkcdvL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
//         "https://m.media-amazon.com/images/I/511E3OdMu6L._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock"
//     ],

//     amazonLink: "https://link.amazon/B02hcvsbT",
//     rating: 3.7,

//     topHighlights: [
//       "Multiple pockets hold phone, wallet, keys all at once",
//       "Soft breathable cotton keeps you comfortable all day",
//       "Drawstring waist adjusts for a personalized fit"
//     ],

//     aboutItem: [
//       "Cargo For Men || Cotton Cargo Pant || Drawstring Waist Pant || Men Cargo || Men Cargo Pants || Men Cargo Pants Cotton || Cargos for Men",
//       "Premium Comfortable Fabric Crafted from soft breathable cotton fabric, these mens cargo trousers casual wear provide superior comfort and durability. Ideal for daily wear, travel, outdoor activities, trekking, and casual lifestyle wear.",
//       "Multi Pocket Utility Design Designed with multiple cargo pockets and side pockets, these multi pocket cargo pants for men offer convenient storage for essentials like mobile phone, wallet, keys, and gadgets, making them practical utility cargo trousers for men.",
//       "Perfect for Outdoor & Casual Wear These cargo trousers for men stylish are perfect for trekking, hiking, biking, travel, gym wear, college wear, streetwear fashion, and daily casual wear, giving you both style and functionality.",
//       "Easy to Style Everyday Outfit Pair these mens cargo pants stylish casual with t-shirts, hoodies, sweatshirts, polo shirts, or sneakers to create a modern streetwear look. A must-have fashion cargo pant for men for every wardrobe."
//      ],

//     additionalInformation: {
//       Manufacturer: "KALAMIXA LLP, KALAMIXA LLP",
//       Packer: "KALAMIXA LLP",
//       Importer: "KALAMIXA LLP",
//       "Item weight":"300 g",
//       "Item Dimensions LxWxH": "20 x 18 x 2 Centimeters",
//       "Net Quantity": "1.00 Count",
//       "Generic Name": "Work Utility Pants",
//     },
//   },

const products = [
  {
    title: "Hoodies",
    images: ["https://m.media-amazon.com/images/I/61B1CWAWgZL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock", "https://m.media-amazon.com/images/I/5178sWNc0zL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock", "https://m.media-amazon.com/images/I/51KbuaihtqL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock"],
    shortDescription: "Material: Fleece fabric with 95% polyester + 5% stretch, designed to feel soft and cosy against the skin, Fit: Regular fit with a pullover style and kangaroo pocket, Sleeve: Full sleeves — great for staying warm this winter Weight: Lightweight at 200 g, so it doesn't feel heavy to wear",
    brand: "Hoodie",
    price: "649",
    affiliateUrl: "https://link.amazon/B0g62kssx"
  },
  {
    title: "stylish shoes",
    images: ["https://m.media-amazon.com/images/I/91uCsPDVBEL._AC_AIweblab1392912,T4_FMavif_SF1042.5,868.5_PQ65_.jpg?aicid=detailPage-mediaBlock",
      "https://m.media-amazon.com/images/I/71aOL9o0awL._AC_AIweblab1392912,T4_FMavif_SF1042.5,868.5_PQ65_.jpg?aicid=detailPage-mediaBlock",
      "https://m.media-amazon.com/images/I/71cMMtY5EmL._AC_AIweblab1392912,T4_FMavif_SF1042.5,868.5_PQ65_.jpg?aicid=detailPage-mediaBlock",
    ],
    shortDescription: " BRUTON EVA Lite Sport Shoes — and you're right, the lightweight design is one of its standout features! Based on the product page, these shoes are built to reduce fatigue and discomfort during extended wear, making them well-suited for gym workouts, running, and daily use.",
    brand: "BRUTON FOOTWEAR",
    price: " 491",
    affiliateUrl: "https://link.amazon/B0ivMYyOO"
  },
  {
    title: "Men's Cotton Ccargo Pants",
    images: [
      "https://m.media-amazon.com/images/I/71bzGBvAlZL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
      "https://m.media-amazon.com/images/I/516xx1McoDL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
      "https://m.media-amazon.com/images/I/51sZdwkcdvL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
      "https://m.media-amazon.com/images/I/511E3OdMu6L._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock"

    ],
    shortDescription: "Cargo For Men || Cotton Cargo Pant || Drawstring Waist Pant || Men Cargo || Men Cargo Pants",
    brand: "KALAMIXA LLP",
    price: "779",
    affiliateUrl: "https://link.amazon/B02hcvsbT"
  },
]



const homePageSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": "Recommended Products",
  "numberOfItems": products.length,

  "itemListElement": products.map((product, index) => ({
    "@type": "ListItem",
    "position": index + 1,

    "item": {
      "@type": "Product",
      "name": product.title,
      "image": product.images,
      "description": product.shortDescription,

      "brand": {
        "@type": "Brand",
        "name": product.brand
      },

      "offers": {
        "@type": "Offer",
        "url": product.affiliateUrl,
        "priceCurrency": "INR",
        "price": product.price,
        "availability": "https://schema.org/InStock",
        "itemCondition": "https://schema.org/NewCondition"
      }
    }
  }))
};

export default function Home() {

  return (
    <>
      <JsonLd data={homePageSchema} />
      <Landing />
      <FeaturedProducts />
      <WhyChooseUs />
      <Testimonials />
      <CTA />
    </>
  );
}
