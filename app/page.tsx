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
    "k-wear",
    "kwear",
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
//     id: 11,
//     title: "Ben Martin Men’s Black Quilted Winter Jackets || Lightweight Puffer Jacket for Men || Full Sleeve Stand Collar Jacket:s || Warm & Comfortable Winter Wear || Casual & Travel Jacket' for Men'",
//     description: "The Ben Martin Men's Black Quilted Winter Jacket is a lightweight puffer jacket designed for everyday winter comfort. It features premium quilted insulation for warmth without bulk, a stand collar for wind protection, full zip closure, and practical side pockets. Made with nylon outer and inner lining, it's ideal for casual wear, office commutes, and travel.",
//     category: "winter jacket",
//     tag: "jacket",
//     originalPrice: 3999,
//     discountPrice: 899,
//     images: [
//       "https://m.media-amazon.com/images/I/81lcQK+MYQL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
//       "https://m.media-amazon.com/images/I/61y8B9lRVBL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
//       "https://m.media-amazon.com/images/I/71jUIHyNpxL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
//       "https://m.media-amazon.com/images/I/51V8gT-pSbL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
//       "https://m.media-amazon.com/images/I/71t23ZuM7tL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
//       "https://m.media-amazon.com/images/I/715Ngh20JML._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
//       "https://m.media-amazon.com/images/I/71xEtO4PemL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
//     ],

//     amazonLink: "https://link.amazon/B0bqKPt8I",
//     rating: 3.8,

//     topHighlights: [
//       "Lightweight quilting traps warmth without heavy bulk",
//       "Stand collar shields neck from cold wind",
//       "Flexible tailoring lets you move freely all day"
//     ],

//     aboutItem: [
//       "LIGHTWEIGHT WARMTH WITHOUT BULK: Premium quilted insulation helps trap body heat while staying lightweight, making it ideal for everyday winter wear without feeling heavy.",
//       "DESIGNED TO MOVE: Smartly tailored fit with flexible construction allows easy movement, perfect for daily commute, travel, and outdoor use.",
//       "PRACTICAL & FUNCTIONAL DETAILS: Features a full front zipper, stand collar for wind protection, side pockets for essentials, and an inner welt pocket for added utility.",
//       "ALL-DAY COMFORT & SOFT FEEL: Smooth inner lining with breathable fabric ensures comfort even during long hours of wear.",
//       "VERSATILE WINTER STYLE: Perfect for casual wear, office commute, travel, and light outdoor activities. Pairs easily with jeans, chinos, or winter layers."  
//     ],

//     additionalInformation: {
//       Manufacturer: "A-41-487-31, GROUND FLOOR, SHOKEEN COMPLEX, OPPOSITE RAVI DASS MANDIR, PEERA GARHI, Delhi, 110087, Maruti Enterprises",
//       Packer: "Maruti Enterprises, A-41-487-31, GROUND FLOOR, SHOKEEN COMPLEX, OPPOSITE RAVI DASS MANDIR, PEERA GARHI, Delhi, 110087",
//       "Item weight": "750 g",
//       "Item Dimensions LxWxH": "22 x 18 x 3 Centimeters",
//       "Net Quantity": "1.00 Count",
//       "Generic Name": "Men's Jacket",
//     },
//   },

// const products = [
//   //hoodies
//   {
//     title: "Tagas Hoodie for Men|Sweatshirt for Man Stylish | Hooded (Sweatshirt) for Mans| Winter Wear for Mans Fleece",
//     images: ["https://m.media-amazon.com/images/I/61B1CWAWgZL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock", "https://m.media-amazon.com/images/I/5178sWNc0zL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock", "https://m.media-amazon.com/images/I/51KbuaihtqL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock"],
//     shortDescription: "Material: Fleece fabric with 95% polyester + 5% stretch, designed to feel soft and cosy against the skin, Fit: Regular fit with a pullover style and kangaroo pocket, Sleeve: Full sleeves — great for staying warm this winter Weight: Lightweight at 200 g, so it doesn't feel heavy to wear",
//     brand: "Hoodie",
//     price: 649,
//     keywords: [
//       "hoodies",
//       "hoodie for men",
//       "hoodie for boys",
//       "hoodie jacket for men",
//       "Boys Hoodie",
//       "Boys' Hoodies",
//       "K-wear clothes",
//       "hoodies for teen boys",
//       "hoodies for boys sale",
//       "hoodies and sweatshirts",
//       "best hoodies for 14 year old boy"
//     ],
//     affiliateUrl: "https://link.amazon/B0g62kssx"
//   },
//   //shoes
//   {
//     title: "BRUTON Men's Adjustable Toe Ring Wedge Sandals | Buckle Strap Cushioned Wedge Footwear | Lightweight & Stylish Casual Slip-On Sandals, Travel & Outdoor Use",
//     images: ["https://m.media-amazon.com/images/I/91uCsPDVBEL._AC_AIweblab1392912,T4_FMavif_SF1042.5,868.5_PQ65_.jpg?aicid=detailPage-mediaBlock",
//       "https://m.media-amazon.com/images/I/71aOL9o0awL._AC_AIweblab1392912,T4_FMavif_SF1042.5,868.5_PQ65_.jpg?aicid=detailPage-mediaBlock",
//       "https://m.media-amazon.com/images/I/71cMMtY5EmL._AC_AIweblab1392912,T4_FMavif_SF1042.5,868.5_PQ65_.jpg?aicid=detailPage-mediaBlock",
//     ],
//     shortDescription: " BRUTON EVA Lite Sport Shoes — and you're right, the lightweight design is one of its standout features! Based on the product page, these shoes are built to reduce fatigue and discomfort during extended wear, making them well-suited for gym workouts, running, and daily use.",
//     brand: "BRUTON FOOTWEAR",
//     price: 491,
//     keywords: [
//       "shoes",
//       "shoes for men",
//       "Sport Shoes",
//       "running shoes for men",
//       "running shoes",
//       "jogging shoes for men",
//       "jogging shoes",
//       "workout shoes for men",
//       "workout shoes",
//       "k-wear"
//     ],
//     affiliateUrl: "https://link.amazon/B0ivMYyOO"
//   },
//   //pant
//   {
//     title: "Men's Cotton Cargo Pants | Stylish Casual Trousers for Men | Relaxed Fit Multi Pocket Cargo Trousers | Drawstring Waist Pant | Comfortable Lower for Men",
//     images: [
//       "https://m.media-amazon.com/images/I/71bzGBvAlZL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
//       "https://m.media-amazon.com/images/I/516xx1McoDL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
//       "https://m.media-amazon.com/images/I/51sZdwkcdvL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
//       "https://m.media-amazon.com/images/I/511E3OdMu6L._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock"

//     ],
//     shortDescription: "Cargo For Men || Cotton Cargo Pant || Drawstring Waist Pant || Men Cargo || Men Cargo Pants",
//     brand: "KALAMIXA LLP",
//     price: 779,
//     keywords: [
//       "pant",
//       "pants for men",
//       "pants for boy",
//       "pant for men",
//       "pants for men",
//       "Men Cargo Pants",
//       "Cotton Cargo Pant",
//       "Cargo pant For Men",
//       "Cargo pant For boy",
//       "k-wear"
//     ],
//     affiliateUrl: "https://link.amazon/B02hcvsbT"
//   },
//   //jacket child
//   {
//     title: "Ben Martin Boys Puffer Jacket | Black Quilted Padded Stylish Winter Jacket for Kids | Stand Collar, Zipper Pockets, Lightweight Warm Casual & Daily Wear Jacket",
//     images: [
//       "https://m.media-amazon.com/images/I/91tXoQt10nL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
//       "https://m.media-amazon.com/images/I/71jbAESo-PL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
//       "https://m.media-amazon.com/images/I/71bMH2l5e5L._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
//       "https://m.media-amazon.com/images/I/81KJTylXZaL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
//       "https://m.media-amazon.com/images/I/81s9kTtkzDL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock"
//     ],
//     shortDescription: "The Ben Martin Boys Puffer Jacket is made of Nylon with a Polyester lining. The nylon outer material is windproof and pill-resistant, making it durable for active kids while the polyester lining provides comfort and warmth.",
//     brand: "Maruti Enterprises",
//     price: 899,
//     keywords: [
//       "jacket",
//       "Coat",
//       "sweater",
//       "mens Jacket",
//       "Jacket for men",
//       "Jacket for kid",
//       "sweater for men",
//       "sweater for kid",
//       "Jacket for kids",
//       "Jacket for men winter",
//       "Jacket for men stylish",
//       "sweater jacket men",
//       "coats and jackets",
//       "Coat for Men",
//       "Winter Wear",
//       "Winter Jacket for Kids",
//       "Stylish Winter Jacket for Kids",
//       "Jacket for children",
//     ],
//     affiliateUrl: "https://link.amazon/B0eCdmfnY"
//   },
//   //jacket men
//   {
//     title: "Ben Martin Men’s Black Quilted Winter Jackets || Lightweight Puffer Jacket for Men || Full Sleeve Stand Collar Jacket:s || Warm & Comfortable Winter Wear || Casual & Travel Jacket' for Men'",
//     images: [
//       "https://m.media-amazon.com/images/I/81lcQK+MYQL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
//       "https://m.media-amazon.com/images/I/61y8B9lRVBL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
//       "https://m.media-amazon.com/images/I/71jUIHyNpxL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
//       "https://m.media-amazon.com/images/I/51V8gT-pSbL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
//       "https://m.media-amazon.com/images/I/71t23ZuM7tL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
//       "https://m.media-amazon.com/images/I/715Ngh20JML._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
//       "https://m.media-amazon.com/images/I/71xEtO4PemL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
//     ],
//     shortDescription: "The Ben Martin Men's Black Quilted Winter Jacket is a lightweight puffer jacket designed for everyday winter comfort. It features premium quilted insulation for warmth without bulk, a stand collar for wind protection, full zip closure, and practical side pockets. Made with nylon outer and inner lining, it's ideal for casual wear, office commutes, and travel.",
//     brand: "Maruti Enterprises",
//     price: 899,
//     keywords: [
//       "jacket",
//       "Coat",
//       "sweater",
//       "Boys Jacket",
//       "sweater jacket men",
//       "Jacket for Men",
//       "Jacket for Men winter",
//       "Coat for Men",
//       "sweater for men",
//       "Travel Jacket for Men",
//       "best jacket for travel",
//       "stylish jacket for men",
//       "Stylish Winter Jacket for men",
//       "Jacket for Travel",
//       "jacket for men traveling",
//       "Winter Wear"
//     ],
//     affiliateUrl: "https://link.amazon/B0eGuTojy"
//   },
//   //watch
//   {
//     title: "Carlington Analog Watches for Men with Leather Strap - CT 1050",
//     images: [
//       "https://m.media-amazon.com/images/I/81Csm5ua3DL._AC_AIweblab1392912,T4_FMavif_SF1018.5,1018.5_PQ65_.jpg?aicid=detailPage-mediaBlock",
//       "https://m.media-amazon.com/images/I/61cBfiZ2orL._AC_AIweblab1392912,T4_FMavif_SF1018.5,1018.5_PQ65_.jpg?aicid=detailPage-mediaBlock",
//       "https://m.media-amazon.com/images/I/61waALCe81L._AC_AIweblab1392912,T4_FMavif_SF1018.5,1018.5_PQ65_.jpg?aicid=detailPage-mediaBlock",
//       "https://m.media-amazon.com/images/I/61fSUCN0YpL._AC_AIweblab1392912,T4_FMavif_SF1018.5,1018.5_PQ65_.jpg?aicid=detailPage-mediaBlock",
//       "https://m.media-amazon.com/images/I/71qGX3frMEL._AC_AIweblab1392912,T4_FMavif_SF1018.5,1018.5_PQ65_.jpg?aicid=detailPage-mediaBlock",
//       "https://m.media-amazon.com/images/I/61Rx92u-k1L._AC_AIweblab1392912,T4_FMavif_SF1018.5,1018.5_PQ65_.jpg?aicid=detailPage-mediaBlock"
//     ],
//     shortDescription: "the Carlington Analog Watches for Men features a lightweight design that weighs just 52 grams — so light you'll barely notice it on your wrist.",
//     brand: "Carlington, Carlington india",
//     price: 998,
//     keywords: [
//       "watch",
//       "watches",
//       "Watch for Men",
//       "watches for men under 1000",
//       "watches for men amazon",
//       "stylish watch for men",
//       "watch with leather strap",
//       "watch with leather belt",
//     ],
//     affiliateUrl: "https://link.amazon/B0d397gxR"
//   },
//   //shirt
//   {
//     title: "MADHAVISTA Men's Cotton Blend Checked Casual Shirt | Full Sleeve Button Down Shirt with Chest Pocket | Regular Fit Plaid for Casual, Smart Casual & Everyday Wear",
//     images: [
//       "https://m.media-amazon.com/images/I/81vvzhorxpL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
//       "https://m.media-amazon.com/images/I/81lM8rmuKlL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
//       "https://m.media-amazon.com/images/I/715ZrVbi90L._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
//       "https://m.media-amazon.com/images/I/81i294cuskL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock"
//     ],
//     shortDescription: "The MADHAVISTA Men's Cotton Blend Checked Casual Shirt is a versatile everyday shirt crafted from soft cotton blend fabric with a timeless checked pattern. It features a button-down collar, chest pocket, and regular fit that works effortlessly with jeans or trousers for casual or smart-casual occasions.",
//     brand: "THE SDP FAB, THE SDP FAB",
//     price: 499,
//     keywords: [
//       "shirts",
//       "shirt",
//       "shirts for men",
//       "shirt for men branded",
//       "Branded shirt for men",
//       "shirt for men casual",
//       "shirts for men",
//       "shirt for boys",
//       "shirts for boys",
//       "Full Sleeve shirt",
//       "Full Sleeve shirt for men",
//       "Full Sleeve shirt for boy",
//       "Checked Casual Shirt"
//     ],
//     affiliateUrl: "https://link.amazon/B09sgLnjM"
//   },
// ]



// const homePageSchema = {
//   "@context": "https://schema.org",
//   "@type": "ItemList",
//   "name": "Recommended Products",
//   "numberOfItems": products.length,

//   "itemListElement": products.map((product, index) => ({
//     "@type": "ListItem",
//     "position": index + 1,

//     "item": {
//       "@type": "Product",
//       "name": product.title,
//       "image": product.images,
//       "description": product.shortDescription,
//       "keywords": [...product.keywords, "k-wear"],

//       "brand": {
//         "@type": "Brand",
//         "name": product.brand
//       },

//       "offers": {
//         "@type": "Offer",
//         "url": product.affiliateUrl,
//         "priceCurrency": "INR",
//         "price": product.price,
//         "availability": "https://schema.org/InStock",
//         "itemCondition": "https://schema.org/NewCondition"
//       }
//     }
//   }))
// };

export default function Home() {

  return (
    <>
      {/* <JsonLd data={homePageSchema} /> */}
      <Landing />
      {/* <FeaturedProducts /> */}
      <WhyChooseUs />
      <Testimonials />
      <CTA />
    </>
  );
}
