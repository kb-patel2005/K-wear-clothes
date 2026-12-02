
"use client";

import Image from "next/image";
import { useState } from "react";

const banners = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShR47hEMK-zefvmPmPmfZ0QlmGICZTO-fQk6snLaqF0Q&s=10",
    "/purse.png",
    "/shoe.png",
    "/watch.png",
];

export default function CategoryBanner() {
    const [active, setActive] = useState(0);

    return (
        <section className="relative w-full overflow-hidden bg-white">
            {/* Carousel */}
            <div
                className="flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${active * 100}%)` }}
            >
                {banners.map((image, index) => (
                    <div
                        key={index}
                        className="relative w-full h-[550px]"
                    >
                        <Image
                            src={image}
                            alt={`k-wear Collections`}
                            fill
                            priority={index === 0}
                            
                            className="object-cover"
                        />
                    </div>
                ))}
            </div>

            {/* Content */}
            <div className="absolute inset-0 z-10 flex items-center justify-center px-5 sm:px-10">
                <div className="flex w-full max-w-[650px] flex-col items-center gap-4 text-center sm:gap-6 lg:gap-9">

                    <h1 className="text-2xl font-extrabold leading-tight text-new-secondary sm:text-3xl md:text-4xl lg:text-5xl">
                        Premium T-shirt Collection
                    </h1>

                    <p className="text-base font-medium text-new-accent sm:text-xl md:text-2xl">
                        Comfort Meets Style
                    </p>

                    <button
                        type="button"
                        className="rounded-full bg-new-primary px-5 py-2 text-sm font-medium leading-6 text-white transition-transform hover:scale-105 sm:px-6 sm:py-2.5"
                    >
                        Explore More ↓
                    </button>
                </div>
            </div>

            {/* Pagination */}
            <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 sm:bottom-5">
                {banners.slice(0, 3).map((_, index) => (
                    <button
                        key={index}
                        type="button"
                        aria-label={`Go to slide ${index + 1}`}
                        onClick={() => setActive(index)}
                        className={`size-2.5 rounded-full transition-all sm:size-3.5 ${
                            active === index
                                ? "bg-zinc-800"
                                : "bg-white"
                        }`}
                    />
                ))}
            </div>
        </section>
    );
}
