'use client'

// const products = [
//     {
//         _id:"6b16e250b29fddfb959d8a56",
//         id: 12,
//         title: "Casual High Top Sneakers",
//         category: "Shoes",
//         originalPrice: 2899,
//         discountPrice: 1999,
//         rating: 4.6,
//         image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=1000",
//         tag: "Bestseller",
//     },
//     {
//         _id:"6b16e250b29fddfb959d8a60",
//         id: 43,
//         title: "Elegant Mini Shoulder Purse",
//         category: "Purse",
//         originalPrice: 1799,
//         discountPrice: 1099,
//         rating: 4.6,
//         image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d",
//         tag: "Popular",
//     },
//     {
//         _id: "6b16e250b29fddfb959d8a5b",
//         id: 18,
//         title: "Classic Silver Analog Watch",
//         category: "Watch",
//         originalPrice: 3499,
//         discountPrice: 2499,
//         rating: 4.8,
//         image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1000",
//         tag: "New",
//     },
//     {
//         _id: "6b16e250b29fddfb959d8a62",
//         id: 8,
//         title: "Everyday Cotton Crew Neck T-Shirt",
//         category: "T-shirt",
//         originalPrice: 599,
//         discountPrice: 399,
//         rating: 4.4,
//         image: "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=1000",
//         tag: "Trending",
//     },
// ];


// export const amazonproducts = [
//   {
//     id: 1,
//     title: "Men's Cotton Blend Checked Shirt",
//     description: "Comfortable cotton blend shirt for everyday and office wear.",
//     category: "Shirt",
//     tag: "Best Seller",

//     images: [
//       "/products/shirt-1.jpg",
//       "/products/shirt-2.jpg",
//       "/products/shirt-3.jpg",
//       "/products/shirt-4.jpg"
//     ],

//     amazonLink: "https://www.amazon.in/",
//     originalPrice: 599,
//     discountPrice: 899,
//     rating: 4.5,

//     topHighlights: [
//       "Cotton blend keeps you cool all day long",
//       "Neutral checks pair with almost any bottom",
//       "Regular fit moves with you, never too tight"
//     ],

//     aboutItem: [
//       "Premium cotton blend fabric for soft feel and breathable comfort",
//       "Full sleeve regular fit shirt suitable for daily, office, and casual wear",
//       "Lightweight and skin-friendly fabric for all-day comfort",
//       "Classic collar and button-down design for versatile styling",
//       "Pairs perfectly with jeans, chinos, cargos, and shorts"
//     ],

//     additionalInformation: {
//       Manufacturer: "Afflatus",
//       Packer: "Afflatus",
//       Importer: "Afflatus, India",
//       "Item Weight": "200 g",
//       "Item Dimensions LxWxH": "50 x 50 x 100 Millimeters",
//       "Net Quantity": "1.0 Count",
//       "Generic Name": "Shirt"
//     }
//   }
// ];


// export default function FeaturedProducts() {

//     const router = useRouter();

//     return (
//         <section className="bg-[#FAF8F0] px-5 py-12">
//             <div className="mx-auto max-w-7xl">
//                 <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
//                     <div>
//                         <span className="text-sm font-bold uppercase tracking-[3px] text-[#B89A32]">
//                             Handpicked for you
//                         </span>
//                         <h2 className="mt-3 text-3xl font-extrabold text-[#242424] sm:text-4xl">
//                             Featured Products
//                         </h2>
//                         <p className="mt-3 max-w-xl text-sm leading-7 text-[#77715F]">
//                             Discover our popular picks, selected to bring quality and style
//                             to your everyday life.
//                         </p>
//                     </div>

//                     <button className="w-fit rounded-full border border-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#242424] transition hover:bg-[#D4AF37]">
//                         View All Products →
//                     </button>
//                 </div>

//                 {/* <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 items-center justify-center"> */}
//                 <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-between">
//                     {products.map((product) => (

//                         <div
//                             key={product.id}
//                             onClick={() => router.push(`/products/${product._id}?category=${product.category}`)}
//                             className="group relative w-[20%] min-w-[310px] overflow-hidden rounded-xl bg-white shadow-[9px_9px_4px_rgba(0,0,0,0.15)] transition-all duration-300  hover:shadow-xl"
//                         >
//                             {/* Product Image */}
//                             <div className="relative h-[320px] overflow-hidden bg-[#F5F2E9]">
//                                 <img
//                                     src={product.image}
//                                     alt={product.title}
//                                     className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
//                                 />

//                                 {/* Product Tag */}
//                                 <span className="absolute left-4 top-4 rounded-full border-1 border-[#D4AF37] px-3 py-1 text-xs font-bold bg-white text-[#D4AF37]">
//                                     {product.tag}
//                                 </span>

//                                 {/* Wishlist */}
//                                 <button
//                                     type="button"
//                                     aria-label="Add to wishlist"
//                                     className="absolute right-4 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-xl text-[#242424] shadow-md transition hover:bg-[#D4AF37]"
//                                 >
//                                     ♡
//                                 </button>
//                             </div>

//                             {/* Product Details */}
//                             <div className="min-h-[133px] border-t border-[#8E8E93]/40 bg-white p-4">
//                                 <div>
//                                     <p className="text-[10px] font-medium uppercase tracking-wider text-[#B89A32]">
//                                         {product.category}
//                                     </p>

//                                     <h3 className="mt-1 font-['Roboto_Condensed'] text-2xl font-bold text-[#D4AF37]">
//                                         {product.title.length > 18
//                                             ? `${product.title.slice(0, 18)}...`
//                                             : product.title}
//                                     </h3>

//                                     <div className="mt-1 flex items-center gap-2 text-xs">
//                                         <span className="text-[#D4AF37]">★</span>
//                                         <span className="font-semibold text-[#242424]">
//                                             {product.rating}
//                                         </span>
//                                         <span className="text-[#8E8E93]">Customer rating</span>
//                                     </div>
//                                 </div>

//                                 {/* Price and Cart */}
//                                 <div className="mt-3 flex items-center justify-between gap-2">
//                                     <div className="flex items-center gap-2">
//                                         <span className="whitespace-nowrap text-xl font-bold text-[#242424]">
//                                             ₹{product.originalPrice.toLocaleString("en-IN")}
//                                         </span>

//                                         <span className="whitespace-nowrap text-xs text-[#8E8E93] line-through">
//                                             ₹{product.discountPrice.toLocaleString("en-IN")}
//                                         </span>
//                                     </div>

//                                     {/* <button
//                                         type="button"
//                                         className="shrink-0 rounded-full border border-[#D4AF37] bg-white px-4 py-2 font-['Roboto_Condensed'] text-xs font-semibold text-[#242424] transition-all duration-300 hover:bg-[#D4AF37]"
//                                     >
//                                         ADD TO CART
//                                     </button> */}
//                                 </div>
//                             </div>
//                         </div>

//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// }

// export default function FeaturedProducts() {
//   const [selectedProduct, setSelectedProduct] = useState(null);
//   const [selectedImageIndex, setSelectedImageIndex] = useState(0);

//   const openProduct = (product) => {
//     setSelectedProduct(product);
//     setSelectedImageIndex(0);
//   };

//   const closeProduct = () => {
//     setSelectedProduct(null);
//     setSelectedImageIndex(0);
//   };

//   useEffect(() => {
//     if (!selectedProduct) return;

//     const previousOverflow = document.body.style.overflow;

//     const handleKeyDown = (event) => {
//       if (event.key === "Escape") {
//         closeProduct();
//       }

//       if (event.key === "ArrowRight") {
//         setSelectedImageIndex((prev) =>
//           (prev + 1) % selectedProduct.images.length
//         );
//       }

//       if (event.key === "ArrowLeft") {
//         setSelectedImageIndex((prev) =>
//           (prev - 1 + selectedProduct.images.length) %
//           selectedProduct.images.length
//         );
//       }
//     };

//     document.body.style.overflow = "hidden";
//     window.addEventListener("keydown", handleKeyDown);

//     return () => {
//       document.body.style.overflow = previousOverflow;
//       window.removeEventListener("keydown", handleKeyDown);
//     };
//   }, [selectedProduct]);

//   const showNextImage = () => {
//     setSelectedImageIndex((prev) =>
//       (prev + 1) % selectedProduct.images.length
//     );
//   };

//   const showPreviousImage = () => {
//     setSelectedImageIndex((prev) =>
//       (prev - 1 + selectedProduct.images.length) %
//       selectedProduct.images.length
//     );
//   };

//   return (
//     <section className="px-4 py-16 md:px-10 lg:px-20">
//       {/* Section Heading */}
//       <div className="mb-10 text-center">
//         <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-yellow-600">
//           Our Collection
//         </p>

//         <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
//           Featured Products
//         </h2>

//         <p className="mt-3 text-gray-500">
//           Explore our handpicked product collection.
//         </p>
//       </div>

//       {/* Product Cards */}
//       <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
//         {products.map((product) => (
//           <button
//             key={product.id}
//             type="button"
//             onClick={() => openProduct(product)}
//             className="group overflow-hidden rounded-xl border border-gray-200 bg-white text-left transition hover:-translate-y-1 hover:shadow-xl"
//           >
//             <div className="relative flex h-64 items-center justify-center bg-gray-50 p-5">
//               {product.tag && (
//                 <span className="absolute left-3 top-3 rounded-full bg-yellow-400 px-3 py-1 text-xs font-semibold text-gray-900">
//                   {product.tag}
//                 </span>
//               )}

//               <img
//                 src={product.images[0]}
//                 alt={product.title}
//                 className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
//               />
//             </div>

//             <div className="p-4">
//               <p className="text-xs font-medium uppercase text-gray-400">
//                 {product.category}
//               </p>

//               <h3 className="mt-2 line-clamp-2 min-h-12 font-semibold text-gray-900">
//                 {product.title}
//               </h3>

//               <div className="mt-3 flex items-center gap-2">
//                 <span className="text-lg font-bold text-gray-900">
//                   ₹{product.discountPrice}
//                 </span>

//                 <span className="text-sm text-gray-400 line-through">
//                   ₹{product.originalPrice}
//                 </span>
//               </div>

//               <p className="mt-2 text-sm text-yellow-600">
//                 ★ {product.rating} / 5
//               </p>

//               <p className="mt-4 text-sm font-semibold text-gray-800">
//                 View Details →
//               </p>
//             </div>
//           </button>
//         ))}
//       </div>

//       {/* Product Details Modal */}
//       {selectedProduct && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm md:p-6"
//           onClick={closeProduct}
//         >
//           <div
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby="product-modal-title"
//             className="relative max-h-[92vh] w-full max-w-6xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
//             onClick={(event) => event.stopPropagation()}
//           >
//             {/* Close Button */}
//             <button
//               type="button"
//               onClick={closeProduct}
//               aria-label="Close product details"
//               className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-2xl text-gray-700 hover:bg-gray-200"
//             >
//               ×
//             </button>

//             <div className="grid grid-cols-1 gap-8 p-5 md:grid-cols-2 md:p-8">

//               {/* Image Gallery */}
//               <div>
//                 <div className="relative flex h-80 items-center justify-center rounded-xl bg-gray-50 p-5 md:h-[450px]">
//                   <img
//                     src={selectedProduct.images[selectedImageIndex]}
//                     alt={selectedProduct.title}
//                     className="h-full w-full object-contain"
//                   />

//                   {selectedProduct.images.length > 1 && (
//                     <>
//                       <button
//                         type="button"
//                         onClick={showPreviousImage}
//                         aria-label="Previous image"
//                         className="absolute left-3 rounded-full bg-white px-4 py-2 text-xl shadow"
//                       >
//                         ‹
//                       </button>

//                       <button
//                         type="button"
//                         onClick={showNextImage}
//                         aria-label="Next image"
//                         className="absolute right-3 rounded-full bg-white px-4 py-2 text-xl shadow"
//                       >
//                         ›
//                       </button>
//                     </>
//                   )}
//                 </div>

//                 {/* Thumbnails */}
//                 <div className="mt-4 flex flex-wrap gap-3">
//                   {selectedProduct.images.map((image, index) => (
//                     <button
//                       key={image}
//                       type="button"
//                       onClick={() => setSelectedImageIndex(index)}
//                       aria-label={`View image ${index + 1}`}
//                       aria-pressed={selectedImageIndex === index}
//                       className={`h-20 w-20 overflow-hidden rounded-lg border-2 p-1 ${
//                         selectedImageIndex === index
//                           ? "border-yellow-500"
//                           : "border-gray-200"
//                       }`}
//                     >
//                       <img
//                         src={image}
//                         alt={`${selectedProduct.title} ${index + 1}`}
//                         className="h-full w-full object-contain"
//                       />
//                     </button>
//                   ))}
//                 </div>
//               </div>

//               {/* Product Information */}
//               <div className="pt-3">
//                 <p className="text-sm font-semibold uppercase tracking-wider text-yellow-600">
//                   {selectedProduct.category}
//                 </p>

//                 <h2
//                   id="product-modal-title"
//                   className="mt-2 pr-8 text-2xl font-bold text-gray-900 md:text-3xl"
//                 >
//                   {selectedProduct.title}
//                 </h2>

//                 <p className="mt-3 leading-7 text-gray-500">
//                   {selectedProduct.description}
//                 </p>

//                 <p className="mt-4 text-yellow-600">
//                   ★ {selectedProduct.rating} / 5
//                 </p>

//                 {/* Price */}
//                 <div className="mt-5 flex items-center gap-3">
//                   <span className="text-3xl font-bold text-gray-900">
//                     ₹{selectedProduct.discountPrice}
//                   </span>

//                   <span className="text-lg text-gray-400 line-through">
//                     ₹{selectedProduct.originalPrice}
//                   </span>
//                 </div>

//                 {/* Amazon Button */}
//                 <a
//                   href={selectedProduct.amazonLink}
//                   target="_blank"
//                   rel="noopener noreferrer sponsored"
//                   className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-yellow-400 px-6 py-3 font-bold text-gray-900 transition hover:bg-yellow-500"
//                 >
//                   View on Amazon ↗
//                 </a>

//                 {/* Top Highlights */}
//                 <div className="mt-8">
//                   <h3 className="text-lg font-bold text-gray-900">
//                     Top Highlights
//                   </h3>

//                   <ul className="mt-3 space-y-2">
//                     {selectedProduct.topHighlights.map((item, index) => (
//                       <li
//                         key={index}
//                         className="flex gap-3 text-sm leading-6 text-gray-600"
//                       >
//                         <span className="text-green-600">✓</span>
//                         {item}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               </div>
//             </div>

//             {/* About This Item */}
//             <div className="border-t border-gray-200 px-5 py-7 md:px-8">
//               <h3 className="text-xl font-bold text-gray-900">
//                 About This Item
//               </h3>

//               <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-7 text-gray-600">
//                 {selectedProduct.aboutItem.map((item, index) => (
//                   <li key={index}>{item}</li>
//                 ))}
//               </ul>
//             </div>

//             {/* Additional Information */}
//             <div className="border-t border-gray-200 px-5 py-7 md:px-8">
//               <h3 className="text-xl font-bold text-gray-900">
//                 Additional Information
//               </h3>

//               <div className="mt-5 overflow-hidden rounded-lg border border-gray-200">
//                 {Object.entries(
//                   selectedProduct.additionalInformation
//                 ).map(([key, value]) => (
//                   <div
//                     key={key}
//                     className="grid grid-cols-2 border-b border-gray-200 last:border-0"
//                   >
//                     <div className="bg-gray-50 p-3 text-sm font-semibold text-gray-700">
//                       {key}
//                     </div>

//                     <div className="p-3 text-sm text-gray-600">
//                       {value}
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>

//           </div>
//         </div>
//       )}
//     </section>
//   );
// }


"use client";

import { Product, products } from "@/lib/data";
import { useEffect, useState } from "react";

export default function FeaturedProducts() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number>(0);

  const openProduct = (product: Product) => {
    setSelectedProduct(product);
    setSelectedImageIndex(0);
  };

  const closeProduct = () => {
    setSelectedProduct(null);
    setSelectedImageIndex(0);
  };

  useEffect(() => {
    if (!selectedProduct) return;

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeProduct();
      }

      if (event.key === "ArrowRight") {
        setSelectedImageIndex((prev) =>
          (prev + 1) % selectedProduct.images.length
        );
      }

      if (event.key === "ArrowLeft") {
        setSelectedImageIndex((prev) =>
          (prev - 1 + selectedProduct.images.length) %
          selectedProduct.images.length
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProduct]);

  const showNextImage = () => {
    if (!selectedProduct?.images.length) return;

    setSelectedImageIndex(
      (prev) => (prev + 1) % selectedProduct.images.length
    );
  };

  const showPreviousImage = () => {
    if (!selectedProduct?.images.length) return;

    setSelectedImageIndex(
      (prev) =>
        (prev - 1 + selectedProduct.images.length) %
        selectedProduct.images.length
    );
  };

  return (
    // <section className="px-5 max-w-7xl mx-auto">
    <section className="bg-[#FAF8F0]/50 px-5 py-12">
      {/* Section Heading */}
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <span className="text-sm font-bold uppercase tracking-[3px] text-[#B89A32]">
              Handpicked for you
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#242424] sm:text-4xl">
              Featured Products
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-[#77715F]">
              Discover our popular picks, selected to bring quality and style
              to your everyday life.
            </p>
          </div>

          <button className="w-fit rounded-full border border-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#242424] transition hover:bg-[#D4AF37]">
            View All Products →
          </button>
        </div>

        {/* Product Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product: Product) => (
            <button
              key={product.id}
              type="button"
              onClick={() => openProduct(product)}
              className="group overflow-hidden rounded-xl border border-gray-200 bg-white text-left transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative flex h-62 items-center justify-center bg-gray-50">
                {product.tag && (
                  <span className="absolute left-3 top-3 z-10 rounded-full bg-yellow-400 px-3 py-1 text-xs font-semibold text-gray-900">
                    {product.tag}
                  </span>
                )}

                <img
                  src={product.images[0]}
                  alt={product.title}
                  className="h-full w-full object-contain object-center transition duration-300 group-hover:scale-105 rounded-t-xl"
                />
              </div>

              <div className="px-4 pb-4 pt-2">
                <p className="text-xs font-medium uppercase text-gray-400">
                  {product.category}
                </p>

                <h3 className="mt-2 line-clamp-2 min-h-12 font-semibold text-gray-900">
                  {product.title}
                </h3>

                <div className="mt-3 flex items-center gap-2">
                  <span className="text-lg font-bold text-gray-900">
                    ₹{product.discountPrice}
                  </span>

                  <span className="text-sm text-gray-400 line-through">
                    ₹{product.originalPrice}
                  </span>
                </div>

                {/* <p className="mt-2 text-sm text-yellow-600">
                  ★ {product.rating} / 5
                </p> */}

                <p className="mt-4 text-sm font-semibold text-gray-800">
                  View Details →
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Product Details Modal */}
        {selectedProduct && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm md:p-6"
            onClick={closeProduct}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="product-modal-title"
              className="relative max-h-[92vh] w-full max-w-6xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
              onClick={(event: React.MouseEvent<HTMLDivElement>) =>
                event.stopPropagation()
              }
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={closeProduct}
                aria-label="Close product details"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-2xl text-gray-700 hover:bg-gray-200"
              >
                ×
              </button>

              <div className="grid grid-cols-1 gap-8 p-5 md:grid-cols-2 md:p-8">
                {/* Image Gallery */}
                <div>
                  <div className="relative flex h-80 items-center justify-center rounded-xl bg-gray-50 p-5 md:h-[450px]">
                    <img
                      src={selectedProduct.images[selectedImageIndex]}
                      alt={selectedProduct.title}
                      className="h-full w-full object-contain"
                    />

                    {selectedProduct.images.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={showPreviousImage}
                          aria-label="Previous image"
                          className="absolute left-3 rounded-full bg-white px-4 py-2 text-xl shadow"
                        >
                          ‹
                        </button>

                        <button
                          type="button"
                          onClick={showNextImage}
                          aria-label="Next image"
                          className="absolute right-3 rounded-full bg-white px-4 py-2 text-xl shadow"
                        >
                          ›
                        </button>
                      </>
                    )}
                  </div>

                  {/* Thumbnails */}
                  <div className="mt-4 flex flex-wrap gap-3">
                    {selectedProduct.images.map((image: string, index: number) => (
                      <button
                        key={`${image}-${index}`}
                        type="button"
                        onClick={() => setSelectedImageIndex(index)}
                        aria-label={`View image ${index + 1}`}
                        aria-pressed={selectedImageIndex === index}
                        className={`h-20 w-20 overflow-hidden rounded-lg border-2 p-1 ${selectedImageIndex === index
                          ? "border-yellow-500"
                          : "border-gray-200"
                          }`}
                      >
                        <img
                          src={image}
                          alt={`${selectedProduct.title} ${index + 1}`}
                          className="h-full w-full object-contain"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Product Information */}
                <div className="pt-3">
                  <p className="text-sm font-semibold uppercase tracking-wider text-yellow-600">
                    {selectedProduct.category}
                  </p>

                  <h2
                    id="product-modal-title"
                    className="mt-2 pr-8 text-2xl font-bold text-gray-900 md:text-2xl"
                  >
                    {selectedProduct.title}
                  </h2>

                  <p className="mt-3 leading-7 text-gray-500">
                    {selectedProduct.description}
                  </p>

                  <p className="mt-4 text-yellow-600">
                    ★ {selectedProduct.rating} / 5
                  </p>

                  {/* Price */}
                  <div className="mt-5 flex items-center gap-3">
                    <span className="text-3xl font-bold text-gray-900">
                      ₹{selectedProduct.discountPrice}
                    </span>

                    <span className="text-lg text-gray-400 line-through">
                      ₹{selectedProduct.originalPrice}
                    </span>
                  </div>

                  {/* Amazon Button */}
                  <a
                    href={selectedProduct.amazonLink}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-yellow-400 px-6 py-3 font-bold text-gray-900 transition hover:bg-yellow-500"
                  >
                    View on Amazon ↗
                  </a>

                  {/* Top Highlights */}
                  <div className="mt-8">
                    <h3 className="text-lg font-bold text-gray-900">
                      Top Highlights
                    </h3>

                    <ul className="mt-3 space-y-2">
                      {selectedProduct.topHighlights.map(
                        (item: string, index: number) => (
                          <li
                            key={index}
                            className="flex gap-3 text-sm leading-6 text-gray-600"
                          >
                            <span className="text-green-600">✓</span>
                            {item}
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                </div>
              </div>

              {/* About This Item */}
              <div className="border-t border-gray-200 px-5 py-7 md:px-8">
                <h3 className="text-xl font-bold text-gray-900">
                  About This Item
                </h3>

                <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-7 text-gray-600">
                  {selectedProduct.aboutItem.map(
                    (item: string, index: number) => (
                      <li key={index}>{item}</li>
                    )
                  )}
                </ul>
              </div>

              {/* Additional Information */}
              <div className="border-t border-gray-200 px-5 py-7 md:px-8">
                <h3 className="text-xl font-bold text-gray-900">
                  Additional Information
                </h3>

                <div className="mt-5 overflow-hidden rounded-lg border border-gray-200">
                  {Object.entries(
                    selectedProduct.additionalInformation
                  ).map(([key, value]) => (
                    <div
                      key={key}
                      className="grid grid-cols-2 border-b border-gray-200 last:border-0"
                    >
                      <div className="bg-gray-50 p-3 text-sm font-semibold text-gray-700">
                        {key}
                      </div>

                      <div className="p-3 text-sm text-gray-600">
                        {value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}