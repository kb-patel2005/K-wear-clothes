
import React from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function AboutHero() {
    return (
        <section className="overflow-hidden w-full bg-[#FAFAF8] px-5">
            <div className=" grid items-center lg:grid-cols-2 lg:gap-16 max-w-7xl mx-auto  py-16 lg:py-12">

                {/* Content */}
                <div className="flex flex-col items-start gap-6">
                    <div className="flex items-center gap-3">
                        <div className="h-0.5 w-8 bg-[#D4AF37]" />
                        <span className="text-xs font-bold tracking-[3px] text-[#B89A32]">
                            ABOUT K-WEAR PRODUCTS
                        </span>
                    </div>
                    
                    <h1 className="font-['Lora'] text-4xl font-bold leading-tight text-[#242424] sm:text-5xl lg:text-6xl">
                        Little things.
                        <br />
                        Better every day.
                    </h1>

                    <p className="max-w-xl text-base leading-8 text-gray-500">
                        From the shoes you slip on to the music you take along,
                        we bring everyday essentials together in one friendly
                        place to shop.
                    </p>

                    <div className="flex flex-wrap items-center gap-6 pt-3">
                        <Link
                            href="/products"
                            className="group inline-flex items-center gap-4 rounded-full bg-[#242424] px-7 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#D4AF37] hover:text-[#242424] hover:shadow-lg hover:shadow-[#D4AF37]/20"
                        >
                            Explore Our Products
                            <ArrowRight
                                size={19}
                                className="transition-transform group-hover:translate-x-1"
                            />
                        </Link>

                        <Link
                            href="#our-story"
                            className="font-semibold text-[#242424] transition-colors hover:text-[#B89A32]"
                        >
                            Our Story ↓
                        </Link>
                    </div>
                </div>

                {/* Image */}
                <div className="group relative h-[350px] overflow-hidden rounded-[30px] bg-[#EDE7D8] sm:h-[430px] lg:h-[470px]">
                    <img
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS887SeQ-WUwef2oxjgCl0r7mwvuqn59ODD7PBa2yWOwA&s=10"
                        alt="K-wear Clothes collection"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-x-5 bottom-5 flex items-center justify-between gap-3 rounded-2xl border border-white/50 bg-white/95 px-5 py-4 shadow-xl backdrop-blur-sm sm:inset-x-6 sm:bottom-6">
                        <h3 className="font-['Lora'] text-base font-bold text-[#242424] sm:text-xl">
                            For your kind of everyday.
                        </h3>

                        <ArrowUpRight
                            size={24}
                            className="shrink-0 text-[#B89A32]"
                        />
                    </div>
                </div>

            </div>
        </section>
    );
}
