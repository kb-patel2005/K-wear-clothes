
import React from 'react'

const products = [
    {
        id: 1,
        name: "Classic White Sneakers",
        category: "Footwear",
        price: 1499,
        oldPrice: 1999,
        rating: 4.8,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNsb5maYpqnkwELPOXfaMugywhRNcCDn7PMO3FXtNA8Q&s=10",
        tag: "Bestseller",
    },
    {
        id: 2,
        name: "Premium Wrist Watch",
        category: "Accessories",
        price: 2199,
        oldPrice: 2999,
        rating: 4.7,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqlqvGUxxs2uqtorubnubJl-WS8vhyvCU0AhHuTao8NA&s=10",
        tag: "Popular",
    },
    {
        id: 3,
        name: "Casual Cotton T-Shirt",
        category: "Clothing",
        price: 799,
        oldPrice: 1099,
        rating: 4.6,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQta7RoRL7UjeSi5ivC43DJzqztq5oSi3z5Sxt6DREZmg&s=10",
        tag: "New",
    },
    {
        id: 4,
        name: "Modern Travel Backpack",
        category: "Bags",
        price: 1299,
        oldPrice: 1799,
        rating: 4.9,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJb4bsfucEZKwJcBLdL088s8Eo1MRgDHnY3Sg6zxfLMw&s=10",
        tag: "Trending",
    },
];

export default function FeaturedProducts() {
    return (
        <section className="bg-[#FAF8F0] px-5 py-12">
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

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {products.map((product) => (

                        <div
                            key={product.id}
                            className="group relative w-full max-w-[352px] overflow-hidden rounded-xl bg-white shadow-[9px_9px_4px_rgba(0,0,0,0.15)] transition-all duration-300  hover:shadow-xl"
                        >
                            {/* Product Image */}
                            <div className="relative h-[320px] overflow-hidden bg-[#F5F2E9]">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="h-full w-full object-fill transition-transform duration-500 group-hover:scale-110"
                                />

                                {/* Product Tag */}
                                <span className="absolute left-4 top-4 rounded-full border-1 border-[#D4AF37] px-3 py-1 text-xs font-bold bg-white text-[#D4AF37]">
                                    {product.tag}
                                </span>

                                {/* Wishlist */}
                                <button
                                    type="button"
                                    aria-label="Add to wishlist"
                                    className="absolute right-4 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-xl text-[#242424] shadow-md transition hover:bg-[#D4AF37]"
                                >
                                    ♡
                                </button>
                            </div>

                            {/* Product Details */}
                            <div className="min-h-[133px] border-t border-[#8E8E93]/40 bg-white p-4">
                                <div>
                                    <p className="text-[10px] font-medium uppercase tracking-wider text-[#B89A32]">
                                        {product.category}
                                    </p>

                                    <h3 className="mt-1 font-['Roboto_Condensed'] text-2xl font-bold text-[#D4AF37]">
                                        {product.name.length > 18
                                            ? `${product.name.slice(0, 18)}...`
                                            : product.name}
                                    </h3>

                                    <div className="mt-1 flex items-center gap-2 text-xs">
                                        <span className="text-[#D4AF37]">★</span>
                                        <span className="font-semibold text-[#242424]">
                                            {product.rating}
                                        </span>
                                        <span className="text-[#8E8E93]">Customer rating</span>
                                    </div>
                                </div>

                                {/* Price and Cart */}
                                <div className="mt-3 flex items-center justify-between gap-2">
                                    <div className="flex items-center gap-2">
                                        <span className="whitespace-nowrap text-xl font-bold text-[#242424]">
                                            ₹{product.price.toLocaleString("en-IN")}
                                        </span>

                                        <span className="whitespace-nowrap text-xs text-[#8E8E93] line-through">
                                            ₹{product.oldPrice.toLocaleString("en-IN")}
                                        </span>
                                    </div>

                                    {/* <button
                                        type="button"
                                        className="shrink-0 rounded-full border border-[#D4AF37] bg-white px-4 py-2 font-['Roboto_Condensed'] text-xs font-semibold text-[#242424] transition-all duration-300 hover:bg-[#D4AF37]"
                                    >
                                        ADD TO CART
                                    </button> */}
                                </div>
                            </div>
                        </div>

                    ))}
                </div>
            </div>
        </section>
    );
}
