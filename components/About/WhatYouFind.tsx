
import React from "react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const categories = [
    {
        title: "Comfort Shoes",
        description: "Step into your day",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNsb5maYpqnkwELPOXfaMugywhRNcCDn7PMO3FXtNA8Q&s=10",
        link: "/category/Shoes",
    },
    {
        title: "Watches",
        description: "Timeless style, every second.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1000",
        link: "/category/Watch",
    },
    {
        title: "Purse & Bags",
        description: "Tune into the little things",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsQZtQZSIMHhNAOsLEgjXJGIwXNI92jfXm7O6n-L1aIQ&s=10",
        link: "/category/Purse",
    },
    {
        title: "jeans & pants",
        description: "For work and downtime",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBeHXx4RCyncoyCfJM5GVS6hPXRV9TImMQubH53Fw73Q&s=10",
        link: "/category/Pants",
    },
    {
        title: "Sunglasses",
        description: "A little everyday style",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUcM4kkQENjYI--1HzOccMee7g-RXrpGYjTQb98K0Uwg&s=10",
        link: "/category/Sunglasses",
    },
    {
        title: "T-Shirts",
        description: "Keep comfort close",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEbmIwTAjZpjR5fCko_BQp9kMEgwddDKJk5jfngZ-8hg&s",
        link: "/category/T-Shirts",
    },
];

export default function WhatYouFind() {
    return (
        <section className="bg-[#FAFAF8] w-full px-5">
            <div className="max-w-7xl mx-auto py-16 lg:py-12">

                {/* Heading */}
                <div className="mb-12 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-2xl">
                        <span className="text-xs font-bold tracking-[3px] text-[#B89A32]">
                            WHAT YOU&apos;LL FIND
                        </span>

                        <h2 className="mt-4 font-['Lora'] text-3xl font-bold leading-tight text-[#242424] sm:text-4xl">
                            One shop. Many everyday moments.
                        </h2>
                    </div>

                    <p className="max-w-md text-sm leading-7 text-gray-500 lg:text-right">
                        A little style, a little tech and plenty of practical
                        finds for the way you live.
                    </p>
                </div>

                {/* Categories */}
                <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
                    {categories.map((item) => (
                        <Link
                            href={item.link}
                            key={item.title}
                            className="group min-w-0"
                        >
                            <div className="relative mb-4 h-40 overflow-hidden rounded-2xl border border-[#D4AF37]/15 bg-white p-2 shadow-sm transition-all duration-300 group-hover:-translate-y-2 group-hover:border-[#D4AF37]/60 group-hover:shadow-xl group-hover:shadow-[#D4AF37]/10 sm:h-48">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    loading="lazy"
                                    className="h-full w-full rounded-xl object-cover transition-transform duration-500 group-hover:scale-105"
                                />

                                <div className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#B89A32] opacity-0 shadow-md transition-all duration-300 group-hover:opacity-100">
                                    <ArrowUpRight size={17} />
                                </div>
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <h3 className="font-['Roboto_Condensed'] text-lg font-bold text-[#242424] transition-colors group-hover:text-[#B89A32] sm:text-xl">
                                    {item.title}
                                </h3>

                                <p className="text-xs leading-5 text-gray-500">
                                    {item.description}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>

            </div>
        </section>
    );
}
