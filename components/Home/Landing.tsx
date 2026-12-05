'use client'

import React from 'react'
import Image from 'next/image'
import PentagonGallery from './PentagonGallery'
import { Typewriter } from 'react-simple-typewriter'
import Gallery from './Gallary'

const images = [
    {
        id: 1,
        src: "/watch1.png"
    },
    {
        id: 2,
        src: "/shoe1.png"
    },
    {
        id: 4,
        src: "/purse1.png"
    },
    {
        id: 5,
        src: "/hodiee1.png"
    },
    {
        id: 6,
        src: "/cap1.png"
    },
];

export default function Landing() {
    return (
        <section className="w-full px-5">
            <div className='relative flex flex-wrap items-center justify-center lg:justify-between py-10 max-w-7xl mx-auto'>

                <div className="flex lg:w-[520px] w-full flex-col justify-center items-start">
                    <div className="absolute -left-50 -top-0 h-72 w-64 rounded-full -z-10 bg-[#FDFBD4] blur-3xl" />
                    <div className="absolute bottom-10 -right-20 h-64 w-64 rounded-full bg-[#FDFBD4] blur-3xl" />

                    {/* Welcome Badge */}

                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-gradient-to-b from-[#FFF9E8] to-[#D4AF37]/15 px-5 py-2.5 shadow-[0_5px_10px_rgba(0,0,0,0.18),0_2px_3px_rgba(212,175,55,0.25),inset_0_2px_3px_rgba(255,255,255,0.9),inset_0_-2px_3px_rgba(184,154,50,0.2)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_15px_rgba(0,0,0,0.2),inset_0_2px_4px_rgba(255,255,255,0.9)]">
                        <span className="text-sm text-[#B89A32] drop-shadow-[0_1px_1px_rgba(0,0,0,0.2)]">
                            ✦
                        </span>

                        <p className="text-xs font-bold uppercase tracking-[2px] text-[#B89A32]">
                            Welcome to K-Cart
                        </p>
                    </div>


                    {/* Main Heading */}
                    <h1 className="mb-5 text-4xl font-extrabold  text-[#242424] sm:text-5xl lg:text-[64px]">
                        We are selling{" "}

                        <span className="text-[#D4AF37]">
                            <Typewriter
                                words={['Shirt', 'T-Shirt', 'Jacket', 'Shoes', 'Hoodies', 'Watches', 'Bags', 'Sunglasses', 'Accessories']}
                                loop={0}
                                cursor
                                cursorStyle='_'
                                typeSpeed={70}
                                deleteSpeed={50}
                                delaySpeed={1000}
                            />
                        </span>
                        Shop Smarter.
                    </h1>

                    {/* Description */}
                    <p className="mb-8 text-base leading-7 text-[#77715F] sm:text-lg">
                        Explore products you'll love at prices you'll appreciate.
                        Enjoy exclusive deals, quality products, and a seamless
                        shopping experience — all in one place.
                    </p>

                    {/* Buttons */}
                    <div className="flex flex-wrap items-center gap-4">
                        <button
                            className="group flex items-center gap-3 rounded-full bg-[#D4AF37] px-5 py-3.5 font-semibold text-white shadow-lg shadow-[#D4AF37]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#B89A32]"
                        >
                            Start Shopping
                            <span className="transition-transform duration-300 group-hover:translate-x-1">
                                →
                            </span>
                        </button>

                        <button className="rounded-full border border-[#D4AF37] px-5 py-3.5 font-semibold text-[#9B812D] transition-all duration-300 hover:bg-[#D4AF37]/10">
                            Explore Deals
                        </button>
                    </div>

                    {/* Bottom Highlights */}
                    {/* <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-[#D4AF37]/20 pt-6">
                    <div>
                        <p className="text-lg font-bold text-[#292929]">Best Deals</p>
                        <p className="text-xs text-[#89816C]">Great value shopping</p>
                    </div>

                    <div className="h-9 w-px bg-[#D4AF37]/30" />

                    <div>
                        <p className="text-lg font-bold text-[#292929]">Easy Shopping</p>
                        <p className="text-xs text-[#89816C]">Simple & convenient</p>
                    </div>

                    <div className="h-9 w-px bg-[#D4AF37]/30" />

                    <div>
                        <p className="text-lg font-bold text-[#292929]">Quality Picks</p>
                        <p className="text-xs text-[#89816C]">Products you'll love</p>
                    </div>
                </div> */}

                </div>


                {/* <PentagonGallery /> */}
                <div className='w-full lg:w-[55%] lg:min-w-[350px]'>
                    <Gallery wid='600px' circles={images} />
                </div>
            </div>

        </section>
    )
}
