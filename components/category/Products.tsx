"use client";

import { useRouter } from "next/navigation";
import { Product, setCurrentProduct } from "@/redux/features/currentProduct/currentProductSlice";
import { useAppDispatch } from "@/redux/hook";
import { useEffect, useState } from "react";

export default function Products({category}: {category: string}) {
    const dispatch = useAppDispatch();
    const router = useRouter();

    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

    useEffect(() => {
        const controller = new AbortController();

        const fetchProducts = async () => {
            try {
                setLoading(true);

                const response = await fetch(
                    `${baseUrl}/api/products/category?category=${category}`,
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
        fetchProducts();
        return () => controller.abort();

    }, []);

    if (loading) {
        return <p className="py-10 text-center">Loading related products...</p>;
    }

    const handleProductClick = (product: (typeof products)[number]) => {
        dispatch(setCurrentProduct(product));
        router.push(`${baseUrl}/products/${product._id}?category=${product.category}`);
    };

    return (
        <section className="bg-[#F8F9FA] px-5 py-12">
            <div className="mx-auto max-w-7xl">

                {/* Heading */}
                <div className="mb-10">
                    <p className="text-xs font-semibold uppercase tracking-[3px] text-[#D4AF37]">
                        Explore Collection
                    </p>

                    <h2 className="mt-2 text-3xl font-bold text-[#09273A] sm:text-4xl">
                        {category} Collection
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                        Showing {products.length} products
                    </p>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 justify-items-center gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                    {products.map((product) => {
                        const discount = product.originalPrice > 0
                            ? Math.round(
                                ((product.originalPrice - product.discountPrice) /
                                    product.originalPrice) * 100
                            )
                            : 0;

                        return (
                            <div
                                key={product._id}
                                onClick={() => handleProductClick(product)}
                                className="group relative w-full max-w-[352px] cursor-pointer overflow-hidden rounded-xl bg-white shadow-[9px_9px_4px_rgba(0,0,0,0.15)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                            >
                                {/* Product Image */}
                                <div className="relative h-[320px] overflow-hidden bg-[#F5F2E9]">
                                    <img
                                        src={product.images[0]}
                                        alt={product.title}
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />

                                    {/* Product Tag */}
                                    <span className="absolute left-4 top-4 rounded-full border border-[#D4AF37] bg-white px-3 py-1 text-xs font-bold text-[#D4AF37]">
                                        New Arrival
                                    </span>

                                    {/* Discount */}
                                    <span className="absolute bottom-4 left-4 rounded-full bg-[#09273A] px-3 py-1.5 text-xs font-bold text-white">
                                        {discount}% OFF
                                    </span>

                                    {/* Wishlist */}
                                    <button
                                        type="button"
                                        aria-label="Add to wishlist"
                                        onClick={(event) => event.stopPropagation()}
                                        className="absolute right-4 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-xl text-[#242424] shadow-md transition hover:bg-[#D4AF37]"
                                    >
                                        ♡
                                    </button>
                                </div>

                                {/* Product Details */}
                                <div className="min-h-[160px] border-t border-[#8E8E93]/40 bg-white p-4">
                                    <p className="text-[10px] font-medium uppercase tracking-wider text-[#B89A32]">
                                        T-Shirt
                                    </p>

                                    <h3 className="mt-1 font-['Roboto_Condensed'] text-2xl font-bold text-[#D4AF37]">
                                        {product.title.length > 22
                                            ? `${product.title.slice(0, 22)}...`
                                            : product.title}
                                    </h3>

                                    <div className="mt-1 flex items-center gap-2 text-xs">
                                        <span className="text-[#D4AF37]">★</span>
                                        <span className="font-semibold text-[#242424]">
                                            {product.rating}
                                        </span>
                                        <span className="text-[#8E8E93]">
                                            Customer rating
                                        </span>
                                    </div>

                                    {/* Price */}
                                    <div className="mt-3 flex items-center justify-between gap-2">
                                        <div className="flex items-center gap-2">
                                            <span className="whitespace-nowrap text-xl font-bold text-[#242424]">
                                                ₹{product.discountPrice.toLocaleString("en-IN")}
                                            </span>

                                            <span className="whitespace-nowrap text-xs text-[#8E8E93] line-through">
                                                ₹{product.originalPrice.toLocaleString("en-IN")}
                                            </span>
                                        </div>

                                        <span className="shrink-0 text-xs font-bold text-[#09273A] transition-colors group-hover:text-[#D4AF37]">
                                            VIEW →
                                        </span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}

                </div>
            </div>
        </section>
    );
}
