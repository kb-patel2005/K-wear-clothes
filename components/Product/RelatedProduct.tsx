"use client";

import Image from "next/image";
import { Heart, Star } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export interface RelatedProduct {
    id: number;
    title: string;
    category: string;
    image: string;
    originalPrice: number;
    discountPrice: number;
    rating: number;
    badge?: string;
}

export interface ProductCard {
    _id: string;
    id: number;
    title: string;
    rating: number;
    category: string;
    originalPrice: number;
    discountPrice: number;
    images: string[];
}

export const relatedProducts: RelatedProduct[] = [
    {
        id: 1,
        title: "Classic Oversized T-Shirt",
        category: "T-shirt",
        image:
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1000",
        originalPrice: 899,
        discountPrice: 599,
        rating: 4.8,
        badge: "Bestseller",
    },
    {
        id: 2,
        title: "Premium Casual T-Shirt",
        category: "T-shirt",
        image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=1000",
        originalPrice: 799,
        discountPrice: 549,
        rating: 4.6,
        badge: "Popular",
    },
    {
        id: 3,
        title: "Essential Cotton T-Shirt",
        category: "T-shirt",
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=1000",
        originalPrice: 999,
        discountPrice: 699,
        rating: 4.7,
    },
    {
        id: 4,
        title: "Urban Streetwear T-Shirt",
        category: "T-shirt",
        image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=1000",
        originalPrice: 1099,
        discountPrice: 749,
        rating: 4.9,
        badge: "New Arrival",
    },
];

interface RelatedProductsProps {
    onProductClick?: (product: RelatedProduct) => void;
    category: string;
}

export default function RelatedProducts({ onProductClick, category }: RelatedProductsProps) {

    const router = useRouter();

    const [products, setProducts] = useState<ProductCard[]>([]);
    const [loading, setLoading] = useState(true);

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

    useEffect(() => {
        const controller = new AbortController();

        const fetchProducts = async () => {
            try {
                setLoading(true);

                const response = await fetch(
                    `${baseUrl}/api/products/category?category=${encodeURIComponent(category)}`,
                    { signal: controller.signal }
                );

                const result = await response.json();

                if (!response.ok || !result.success) {
                    throw new Error(result.message || "Failed to fetch products");
                }

                setProducts(result.data);

            } catch (error) {
                if (!controller.signal.aborted) {
                    console.error("Error fetching related products:", error);
                    setProducts([]);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        if (category) {
            fetchProducts();
        }

        return () => controller.abort();

    }, [category]);

    if (loading) {
        return <p className="py-10 text-center">Loading related products...</p>;
    }

    return (
        <section className="w-full lg:px-0 px-5 py-12 bg-[#FAF8F0]">
            <div className="mx-auto max-w-7xl">
                <div className="mb-8 flex items-end justify-between">
                    <div>
                        <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#D4AF37]">
                            You May Also Like
                        </span>
                        <h2 className="mt-2 font-['Roboto_Condensed'] text-3xl font-bold text-[#09273A] sm:text-4xl">
                            Related Products
                        </h2>
                        <p className="mt-2 text-sm text-gray-500">
                            Explore more products selected for you.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-2 justify-items-center gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
                    {products.map((product:ProductCard) => (
                        <div
                            key={product._id}
                            role={onProductClick ? "button" : undefined}
                            tabIndex={onProductClick ? 0 : undefined}
                            onClick={() => router.push(`/products/${product._id}?category=${product.category}`)}
                            // onKeyDown={(event) => {
                            //     if (onProductClick && (event.key === "Enter" || event.key === " ")) {
                            //         onProductClick(product);
                            //     }
                            // }}
                            className="group relative w-full max-w-[352px] cursor-pointer overflow-hidden rounded-xl bg-white shadow-[5px_5px_14px_rgba(0,0,0,0.10)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                        >
                            <div className="relative h-[190px] overflow-hidden bg-[#F5F2E9] sm:h-[260px] lg:h-[320px]">
                                <Image
                                    src={product.images[0]}
                                    alt={product.title}
                                    fill
                                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                                />

                                {/* {product.badge && (
                                <span className="absolute left-3 top-3 rounded-full border border-[#D4AF37] bg-white px-3 py-1 text-[10px] font-bold text-[#D4AF37] sm:left-4 sm:top-4 sm:text-xs">
                                    {product.badge}
                                </span>
                            )} */}

                                <button
                                    type="button"
                                    aria-label="Add to wishlist"
                                    onClick={(event) => event.stopPropagation()}
                                    className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#242424] shadow-md transition-all duration-300 hover:bg-[#D4AF37] hover:text-white sm:right-4 sm:top-4 sm:h-9 sm:w-9"
                                >
                                    <Heart size={17} />
                                </button>

                                <div className="absolute inset-x-0 bottom-0 translate-y-full bg-[#09273A]/90 px-3 py-3 text-center text-xs font-semibold tracking-wider text-white transition-transform duration-300 group-hover:translate-y-0">
                                    VIEW PRODUCT
                                </div>
                            </div>

                            <div className="min-h-[125px] border-t border-[#8E8E93]/30 bg-white p-3 sm:min-h-[140px] sm:p-4">
                                <p className="text-[9px] font-medium uppercase tracking-wider text-[#B89A32] sm:text-[10px]">
                                    T-Shirt
                                </p>
                                <h3 className="mt-1 truncate font-['Roboto_Condensed'] text-lg font-bold text-[#D4AF37] sm:text-2xl">
                                    {product.title}
                                </h3>

                                <div className="mt-1 flex items-center gap-1.5 text-xs">
                                    <Star size={13} className="fill-[#D4AF37] text-[#D4AF37]" />
                                    <span className="font-semibold text-[#242424]">
                                        {product.rating}
                                    </span>
                                    <span className="hidden text-[#8E8E93] sm:inline">
                                        Customer rating
                                    </span>
                                </div>

                                <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1">
                                    <span className="text-base font-bold text-[#242424] sm:text-xl">
                                        ₹{product.discountPrice.toLocaleString("en-IN")}
                                    </span>
                                    <span className="text-[10px] text-[#8E8E93] line-through sm:text-xs">
                                        ₹{product.originalPrice.toLocaleString("en-IN")}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
