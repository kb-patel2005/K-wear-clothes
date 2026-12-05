
import React from "react";
import { ArrowUpRight } from "lucide-react";

export default function OurStory() {
    return (
        <section id="our-story" className="bg-white w-full px-5">
            <div className=" grid max-w-7xl mx-auto  items-center gap-12 py-16 lg:grid-cols-2 lg:gap-20 lg:py-12">

                {/* Image */}
                <div className="group relative h-[300px] overflow-hidden rounded-[30px] bg-[#F3EAD5] sm:h-[400px]">
                    <img
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT84AXLE0GlaZenvIdaLekjNg30Dru2AmElO9qXyPF-8A&s=10"
                        alt="daily use clothes"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    <div className="absolute bottom-5 left-5 rounded-xl border border-white/50 bg-white/90 px-5 py-3 shadow-lg backdrop-blur-sm">
                        <p className="text-sm font-bold text-[#242424]">
                            Made for everyday living
                        </p>
                    </div>
                </div>

                {/* Content */}
                <div className="flex flex-col items-start gap-5">
                    <span className="text-xs font-bold tracking-[3px] text-[#B89A32]">
                        OUR STORY
                    </span>

                    <h2 className="font-['Lora'] text-3xl font-bold leading-tight text-[#242424] sm:text-4xl">
                        A simple idea, made for real life.
                    </h2>

                    <p className="text-base leading-8 text-gray-500">
                        At Krish Home Accessories, we believe shopping for
                        the everyday should feel easy. Useful products,
                        comfortable choices and a good deal shouldn&apos;t be
                        hard to find.
                    </p>

                    <p className="text-base leading-8 text-gray-500">
                        That&apos;s why our shop brings together the things you
                        wear, work with and enjoy — so you can spend less
                        time searching and more time getting on with your day.
                    </p>

                    <div className="mt-3 flex items-center gap-4 border-l-[3px] border-[#D4AF37] py-2 pl-5">
                        <p className="font-['Lora'] text-lg font-semibold leading-8 text-[#242424] sm:text-xl">
                            Everyday needs. Thoughtful choices. Better value.
                        </p>
                    </div>

                    <a
                        href="/products"
                        className="group mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#B89A32] transition-colors hover:text-[#242424]"
                    >
                        Discover K-wear Collection
                        <ArrowUpRight
                            size={18}
                            className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                        />
                    </a>
                </div>

            </div>
        </section>
    );
}
