export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  tag?: string;
  images: string[];
  amazonLink: string;
  originalPrice: number;
  discountPrice: number;
  rating: number;
  topHighlights: string[];
  aboutItem: string[];
  additionalInformation: Record<string, string>;
}

export const products: Product[] = [
  // {
  //   id: 1,
  //   title: "Afflatus Men’s Checked Casual Premium Cotton Blend Full Sleeve Regular Fit Check Shirt for Man | Stylish Checks Shirt for Casual Wear | Cotton Shirt for Men",
  //   description:
  //     "Comfortable cotton blend shirt for everyday, office, and casual wear.",
  //   category: "Shirt",
  //   tag: "Shirt",
  //   originalPrice: 1999,
  //   discountPrice: 474,
  //   images: [
  //     "https://m.media-amazon.com/images/I/A1-0aghx19L._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
  //     "https://m.media-amazon.com/images/I/71FQR6kAgXL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
  //     "https://m.media-amazon.com/images/I/71bBrVkO54L._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
  //     "https://m.media-amazon.com/images/I/719x2kitmcL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
  //   ],

  //   amazonLink: "https://link.amazon/B0bpachUc",
  //   rating: 3.6,

  //   topHighlights: [
  //     "Cotton blend keeps you cool all day long",
  //     "Neutral checks pair with almost any bottom",
  //     "Regular fit moves with you, never too tight",
  //   ],

  //   aboutItem: [
  //     "Premium cotton blend fabric for soft feel and breathable comfort",
  //     "Full sleeve regular fit shirt suitable for daily, office, and casual wear",
  //     "Lightweight and skin-friendly fabric for all-day comfort",
  //     "Classic collar and button-down design for versatile styling",
  //     "Pairs perfectly with jeans, chinos, cargos, and shorts",
  //   ],

  //   additionalInformation: {
  //     Manufacturer: "Afflatus",
  //     Packer: "Afflatus",
  //     Importer: "Afflatus, India",
  //     "Item Weight": "200 g",
  //     "Item Dimensions LxWxH": "50 x 50 x 100 Millimeters",
  //     "Net Quantity": "1.0 Count",
  //     "Generic Name": "Shirt",
  //   },
  // },
  {
    id: 5,
    title: "Tagas Hoodie for Men|Sweatshirt for Man Stylish | Hooded (Sweatshirt) for Mans| Winter Wear for Mans Fleece",
    description: "Material: Fleece fabric with 95% polyester + 5% stretch, designed to feel soft and cosy against the skin, Fit: Regular fit with a pullover style and kangaroo pocket, Sleeve: Full sleeves — great for staying warm this winter Weight: Lightweight at 200 g, so it doesn't feel heavy to wear",
    category: "Hoodies",
    tag: "Hoodies",
    originalPrice: 1999,
    discountPrice: 649,
    images: [
      "https://m.media-amazon.com/images/I/61B1CWAWgZL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
      "https://m.media-amazon.com/images/I/5178sWNc0zL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
      "https://m.media-amazon.com/images/I/51KbuaihtqL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
      "https://m.media-amazon.com/images/I/51i-RUbv5DL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock"
    ],

    amazonLink: "https://link.amazon/B0g62kssx",
    rating: 3.9,

    topHighlights: [
      "Featherweight design cuts fatigue during workoutsSoft fabric feels comfortable against skin",
      "Kangaroo pocket keeps hands warm and items secureWashable shoes stay fresh without special care",
      "Full sleeves provide extended arm coverageEVA sole cushions feet for extended wear"
    ],

    aboutItem: [
      "Neckline: Round Neck, Details:Pullover, Sleeve Length: Full Sleeve, Sleeve Type: Regular Sleeve",
      "Length: Regular, Fit Type: Regular Fit",
      "Fabric: 5 % Stretchable , Composition: 95 % Polyster"
    ],

    additionalInformation: {
      Manufacturer: "TIFFNY CORPORATION, Tiffny Corporation, Plot No. 40, Yogi Estate-2, Jitali, Ankleshwar Gujarat -393001- 7284816748-tiffnycorporations@gmail.com",
      Packer: "Tiffny Corporation, Plot No. 40, Yogi Estate-2, Jitali, Ankleshwar Gujarat -393001- 7284816748-tiffnycorporations@gmail.com",
      Importer: "Tiffny Corporation, Plot No. 40, Yogi Estate-2, Jitali, Ankleshwar Gujarat -393001- 7284816748-tiffnycorporations@gmail.com",
      "Item weight": "200 g",
      "Item Dimensions LxWxH": "66 x 116.8 x 66 Centimeters",
      "Net Quantity": "1 Count",
      "Generic Name": "Sweatshirt",
    },
  },
  {
    id: 6,
    title: "MADHAVISTA Men's Cotton Blend Checked Casual Shirt | Full Sleeve Button Down Shirt with Chest Pocket | Regular Fit Plaid for Casual, Smart Casual & Everyday Wear",
    description:
      "",
    category: "Shirt",
    tag: "Shirt",
    originalPrice: 1499,
    discountPrice: 499,
    images: [
      "https://m.media-amazon.com/images/I/81vvzhorxpL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
      "https://m.media-amazon.com/images/I/715ZrVbi90L._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
      "https://m.media-amazon.com/images/I/81lM8rmuKlL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
      "https://m.media-amazon.com/images/I/81i294cuskL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock"
    ],

    amazonLink: "https://link.amazon/B06WSBW15",
    rating: 4.8,

    topHighlights: [
      "Material - compositionCotton Blend",
      "Fit type - Regular Fit",
      "Sleeve type - Cuff Sleeve",
      "Collar style - Button Down",
      "Length - Standard Length",
      "Style - Modern"
    ],

    aboutItem: [
      "PREMIUM COTTON BLEND FABRIC: Made from a comfortable cotton blend fabric that offers a soft hand feel, breathability and durability for effortless everyday wear and long-lasting use.",
      "CLASSIC CHECKED PATTERN: Features a timeless checked pattern with a structured button-down front and coordinated chest pocket, creating a versatile look for casual and smart-casual styling.",
      "COMFORTABLE REGULAR FIT: Designed with a regular fit that provides comfortable movement and a relaxed silhouette, making it suitable for everyday outings, travel and casual occasions.",
      "VERSATILE STYLING: Pair it with jeans, chinos or casual trousers for different looks. Wear it buttoned or layered over a basic tee for an easy, contemporary outfit.",
      "OCCASION & CARE: Suitable for casual outings, travel, college, weekend plans and everyday wear. Recommended care: gentle machine wash or hand wash, do not bleach, and wash with similar colours."
    ],

    additionalInformation: {
      Manufacturer: "THE SDP FAB, THE SDP FAB",
      Packer: "THE SDP FAB",
      Importer: "THE SDP FAB",
      "Item Weight": "230 g",
      "Item Dimensions LxWxH": "25 x 22 x 2 Centimeters",
      "Net Quantity": "1.0 Count",
      "Generic Name": "Shirt",
    },
  },
  {
    id: 4,
    title: "BRUTON Men's Adjustable Toe Ring Wedge Sandals | Buckle Strap Cushioned Wedge Footwear | Lightweight & Stylish Casual Slip-On Sandals, Travel & Outdoor Use",
    description: " BRUTON EVA Lite Sport Shoes — and you're right, the lightweight design is one of its standout features! Based on the product page, these shoes are built to reduce fatigue and discomfort during extended wear, making them well-suited for gym workouts, running, and daily use.",
    category: "shoes",
    tag: "Shoes",
    originalPrice: 2499,
    discountPrice: 491,
    images: [
      "https://m.media-amazon.com/images/I/91uCsPDVBEL._AC_AIweblab1392912,T4_FMavif_SF1042.5,868.5_PQ65_.jpg?aicid=detailPage-mediaBlock",
      "https://m.media-amazon.com/images/I/71aOL9o0awL._AC_AIweblab1392912,T4_FMavif_SF1042.5,868.5_PQ65_.jpg?aicid=detailPage-mediaBlock",
      "https://m.media-amazon.com/images/I/71cMMtY5EmL._AC_AIweblab1392912,T4_FMavif_SF1042.5,868.5_PQ65_.jpg?aicid=detailPage-mediaBlock",
      "https://m.media-amazon.com/images/I/81-80q7AVPL._AC_AIweblab1392912,T4_FMavif_SF1042.5,868.5_PQ65_.jpg?aicid=detailPage-mediaBlock"
    ],

    amazonLink: "https://link.amazon/B0ivMYyOO",
    rating: 3.7,

    topHighlights: [
      "Featherweight design cuts fatigue during workouts",
      "Washable shoes stay fresh without special care",
      "EVA sole cushions feet for extended wear"
    ],

    aboutItem: [
      "Versatile Design: Suitable for men, boys, gym workouts, jogging, walking, running, and daily use.",
      "Premium Quality Materials: Crafted with high-quality Synthetic Leather and EVA Sole materials to ensure durability and comfort.",
      "Stylish and Trendy: Features the latest designs to keep you looking trendy and fashionable while you exercise.",
      "Easy to Clean: Washable design makes maintenance a breeze, ensuring your shoes stay fresh for longer.",
      "Comfortable Fit: Designed for optimal comfort during extended wear, reducing fatigue and discomfor"
    ],

    additionalInformation: {
      Manufacturer: "BRUTON FOOTWEAR, STS Enterprises",
      Packer: "BRUTON FOOTWEAR",
      Importer: "BRUTON FOOTWEAR",
      "Item weight": "400 g",
      "Item Dimensions LxWxH": "24 x 11 x 7 Centimeters",
      "Net Quantity": "1.0 Set",
      "Generic Name": "Hiking Shoe",
    },
  },
  // {
  //   id: 2,
  //   title: "Fastrack Analog Unisex-Adult Watch",
  //   description:
  //     "Water resistant up to 3ATM for daily splashes and washing and Lightweight silicone strap stays comfortable all day long",
  //   category: "Watch",
  //   tag: "Watch",
  //   originalPrice: 995,
  //   discountPrice: 765,
  //   images: [
  //     "https://m.media-amazon.com/images/I/71hlUZCLvhL._AC_AIweblab1392912,T4_FMavif_SF1014.0,1318.5_PQ65_.jpg?aicid=detailPage-mediaBlock",
  //     "https://m.media-amazon.com/images/I/71lPQWKWaiL._AC_AIweblab1392912,T4_FMavif_SF1014.0,1318.5_PQ65_.jpg?aicid=detailPage-mediaBlock",
  //     "https://m.media-amazon.com/images/I/71yoBdyW3-L._AC_AIweblab1392912,T4_FMavif_SF1014.0,1318.5_PQ65_.jpg?aicid=detailPage-mediaBlock",
  //     "https://m.media-amazon.com/images/I/61Lms85F-mL._AC_AIweblab1392912,T4_FMavif_SF1014.0,1318.5_PQ65_.jpg?aicid=detailPage-mediaBlock"
  //   ],

  //   amazonLink: "https://link.amazon/B0aVz8BY9",
  //   rating: 4.1,

  //   topHighlights: [
  //     "Water resistant up to 3ATM for daily splashes and washing",
  //     "Crisp white hands cut through black dial for easy reading",
  //     "Lightweight silicone strap stays comfortable all day long",
  //     "Regular fit moves with you, never too tight",
  //   ],

  //   aboutItem: [
  //     "Abyss of Time: The deep black dial creates a captivating sense of depth and understated drama.",
  //     "White Precision in the Void: Crisp white indices and hands offer stark contrast and effortless readability against the black.",
  //     "Liquid Black Form: The smooth black case and silicone strap merge into a seamless, contemporary silhouette.",
  //     "Beyond Gender: Its stark simplicity makes it a versatile statement for any wrist.",
  //     "The Power of Empty Space: This watch speaks volumes through what it omits, embracing the potent beauty of minimalism.",
  //   ],

  //   additionalInformation: {
  //     Manufacturer: "Titan Company Limited, Sipcot Industrial Complex, Hosur, Tamil Nadu - 635129, Titan Company Ltd, 3 Sipcot Industrial Complex, Hosur - 635126; Telephone : +91-(0)4344-664199",
  //     Packer: "Titan Company Limited, Sipcot Industrial Complex, Hosur, Tamil Nadu - 635129",
  //     Importer: "India",
  //     "Item Dimensions LxWxH": "14 x 7 x 100 Centimeters",
  //     "Net Quantity": "1 Count",
  //     "Generic Name": "Casual Watch",
  //   },
  // },
  {
    id: 3,
    title: "Carlington Analog Watches for Men with Leather Strap - CT 1050",
    description:
      "the Carlington Analog Watches for Men features a lightweight design that weighs just 52 grams — so light you'll barely notice it on your wrist.",
    category: "Watch",
    tag: "Wrist Watches",
    originalPrice: 4999,
    discountPrice: 998,
    images: [
      "https://m.media-amazon.com/images/I/81Csm5ua3DL._AC_AIweblab1392912,T4_FMavif_SF1018.5,1018.5_PQ65_.jpg?aicid=detailPage-mediaBlock",
      "https://m.media-amazon.com/images/I/61fSUCN0YpL._AC_AIweblab1392912,T4_FMavif_SF1018.5,1018.5_PQ65_.jpg?aicid=detailPage-mediaBlock",
      "https://m.media-amazon.com/images/I/61cBfiZ2orL._AC_AIweblab1392912,T4_FMavif_SF1018.5,1018.5_PQ65_.jpg?aicid=detailPage-mediaBlock",
      "https://m.media-amazon.com/images/I/61waALCe81L._AC_AIweblab1392912,T4_FMavif_SF1018.5,1018.5_PQ65_.jpg?aicid=detailPage-mediaBlock",
      "https://m.media-amazon.com/images/I/719+rwt4CYL._AC_AIweblab1392912,T4_FMavif_SF1018.5,1018.5_PQ65_.jpg?aicid=detailPage-mediaBlock",

    ],

    amazonLink: "https://link.amazon/B0hm8CKF3",
    rating: 4.0,

    topHighlights: [
      "Lightweight design won't weigh down your wrist",
      "Scratch-resistant dial keeps it looking sharp",
      "Works with casual and formal outfits alike"
    ],

    aboutItem: [
      "DESIGN - This men's analog watch boasts a captivating design that exudes timeless style. Its simple yet sophisticated design ensures it remains a fashionable accessory for years to come. Embodying a never-ending quest for elegance, this watch is the perfect blend of contemporary and enduring fashion.",
      "FEATURES - With a 47 mm dial width and a 125 mm strap length, this watch strikes the perfect balance between comfort and style. The round dial is protected by a hardened scratch-resistant design, ensuring durability and longevity. Crafted with an alloy case material, this watch showcases a reliable 3-hand analog quartz movement and a secure closure, offering both precision and convenience",
      "STYLISH - Updated with modern stick indexes markers and complemented by premium leather strap, this men's watch exudes unparalleled style and sophistication. The stainless steel accents further enhance its overall appeal, creating a seamless blend of timeless charm and contemporary design. This model not only showcases accurate timekeeping but also serves as a durable and fashionable accessory for the modern man.",
      "CARE INSTRUCTIONS - To maintain the pristine condition of your watch, simply wipe it with a soft cloth after every use. Store it in a flat box or a dedicated watch case to prevent accidental scratches. Keep the watch away from direct heat and exposure to strong reactive chemicals, ensuring its longevity and preserving its aesthetic appeal.",
      "WARRANTY - Enjoy peace of mind with a 1-year warranty from the date of purchase. This warranty covers manufacturing defects, providing you with confidence in the quality and craftsmanship of your timepiece."
    ],

    additionalInformation: {
      Manufacturer: "Carlington, Carlington india | 8100323453 | support@carlington.in",
      Packer: "Carlington, India",
      Importer: "Carlington india | 8100323453 | support@carlington.in",
      "Item Dimensions LxWxH": "25 x 4.7 x 1.3 Centimeters",
      "Included Components": "Battery",
      "Net Quantity": "1.00 Count",
      "Generic Name": "Casual Watch",
    },
  },

  {
    id: 7,
    title: "Men's Cotton Cargo Pants | Stylish Casual Trousers for Men | Relaxed Fit Multi Pocket Cargo Trousers | Drawstring Waist Pant | Comfortable Lower for Men",
    description:
      "", category: "pants",
    tag: "Casual Trousers",
    originalPrice: 4999,
    discountPrice: 779,
    images: [
        "https://m.media-amazon.com/images/I/71bzGBvAlZL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
        "https://m.media-amazon.com/images/I/516xx1McoDL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
        "https://m.media-amazon.com/images/I/51sZdwkcdvL._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock",
        "https://m.media-amazon.com/images/I/511E3OdMu6L._AC_AIweblab1392912,T4_FMavif_SF1018.5,849.0_PQ65_.jpg?aicid=detailPage-mediaBlock"
    ],

    amazonLink: "https://link.amazon/B02hcvsbT",
    rating: 3.7,

    topHighlights: [
      "Multiple pockets hold phone, wallet, keys all at once",
      "Soft breathable cotton keeps you comfortable all day",
      "Drawstring waist adjusts for a personalized fit"
    ],

    aboutItem: [
      "Cargo For Men || Cotton Cargo Pant || Drawstring Waist Pant || Men Cargo || Men Cargo Pants || Men Cargo Pants Cotton || Cargos for Men",
      "Premium Comfortable Fabric Crafted from soft breathable cotton fabric, these mens cargo trousers casual wear provide superior comfort and durability. Ideal for daily wear, travel, outdoor activities, trekking, and casual lifestyle wear.",
      "Multi Pocket Utility Design Designed with multiple cargo pockets and side pockets, these multi pocket cargo pants for men offer convenient storage for essentials like mobile phone, wallet, keys, and gadgets, making them practical utility cargo trousers for men.",
      "Perfect for Outdoor & Casual Wear These cargo trousers for men stylish are perfect for trekking, hiking, biking, travel, gym wear, college wear, streetwear fashion, and daily casual wear, giving you both style and functionality.",
      "Easy to Style Everyday Outfit Pair these mens cargo pants stylish casual with t-shirts, hoodies, sweatshirts, polo shirts, or sneakers to create a modern streetwear look. A must-have fashion cargo pant for men for every wardrobe."
     ],

    additionalInformation: {
      Manufacturer: "KALAMIXA LLP, KALAMIXA LLP",
      Packer: "KALAMIXA LLP",
      Importer: "KALAMIXA LLP",
      "Item weight":"300 g",
      "Item Dimensions LxWxH": "20 x 18 x 2 Centimeters",
      "Net Quantity": "1.00 Count",
      "Generic Name": "Work Utility Pants",
    },
  },



  // {
  //   id: 2,
  //   title: "Premium Oversized T-Shirt",
  //   description:
  //     "Modern oversized T-shirt designed for comfortable everyday styling.",
  //   category: "T-Shirt",
  //   tag: "Trending",

  //   images: [
  //     "/products/tshirt-1.jpg",
  //     "/products/tshirt-2.jpg",
  //     "/products/tshirt-3.jpg",
  //   ],

  //   amazonLink: "https://www.amazon.in/",
  //   originalPrice: 1999,
  //   discountPrice: 799,

  //   topHighlights: [
  //     "Soft and breathable fabric",
  //     "Modern oversized fit",
  //     "Perfect for everyday casual styling",
  //   ],

  //   aboutItem: [
  //     "Premium comfortable fabric",
  //     "Oversized casual fit",
  //     "Suitable for daily wear",
  //     "Easy to pair with jeans and trousers",
  //   ],

  //   additionalInformation: {
  //     Manufacturer: "Brand Name",
  //     Packer: "Brand Name",
  //     Importer: "India",
  //     "Item Weight": "180 g",
  //     "Net Quantity": "1 Count",
  //     "Generic Name": "T-Shirt",
  //   },
  // },

  // {
  //   id: 3,
  //   title: "Classic Men's Wrist Watch",
  //   description:
  //     "Elegant wristwatch suitable for casual and formal occasions.",
  //   category: "Watch",
  //   tag: "Popular",

  //   images: [
  //     "/products/watch-1.jpg",
  //     "/products/watch-2.jpg",
  //     "/products/watch-3.jpg",
  //   ],

  //   amazonLink: "https://www.amazon.in/",
  //   originalPrice: 1299,
  //   discountPrice: 1799,
  //   rating: 4.7,

  //   topHighlights: [
  //     "Elegant modern design",
  //     "Suitable for casual and formal occasions",
  //     "Versatile everyday accessory",
  //   ],

  //   aboutItem: [
  //     "Classic wristwatch design",
  //     "Comfortable everyday styling",
  //     "Suitable for multiple occasions",
  //   ],

  //   additionalInformation: {
  //     Manufacturer: "Brand Name",
  //     Packer: "Brand Name",
  //     Importer: "India",
  //     "Generic Name": "Wrist Watch",
  //   },
  // },

  // {
  //   id: 4,
  //   title: "Stylish Fashion Sunglasses",
  //   description:
  //     "Modern sunglasses designed to complement your everyday style.",
  //   category: "Sunglasses",
  //   tag: "Featured",

  //   images: [
  //     "/products/sunglasses-1.jpg",
  //     "/products/sunglasses-2.jpg",
  //     "/products/sunglasses-3.jpg",
  //   ],

  //   amazonLink: "https://www.amazon.in/",
  //   originalPrice: 499,
  //   discountPrice: 799,
  //   rating: 4.5,

  //   topHighlights: [
  //     "Modern stylish frame",
  //     "Lightweight design",
  //     "Suitable for everyday styling",
  //   ],

  //   aboutItem: [
  //     "Contemporary frame design",
  //     "Lightweight construction",
  //     "Suitable for casual outings",
  //   ],

  //   additionalInformation: {
  //     Manufacturer: "Brand Name",
  //     Packer: "Brand Name",
  //     Importer: "India",
  //     "Generic Name": "Sunglasses",
  //   },
  // },
];
