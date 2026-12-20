import React from 'react'

const features = [
    {
        icon: "🏷️",
        title: "Best Deals",
        desc: "Amazing deals and competitive prices on products.",
    },
    {
        icon: "✨",
        title: "Quality Products",
        desc: "High-quality products that meet your expectations.",
    },
    {
        icon: "🚚",
        title: "Fast Delivery",
        desc: "your products delivered right to your doorstep.",
    },
    {
        icon: "🎧",
        title: "Customer Support",
        desc: "Support team available for a nice shopping experience.",
    },
];

export default function WhyChooseUs() {
    return (
        <section className="relative bg-[#FAF8F0] px-5 pb-12 pt-12">
            <div className="relative max-w-7xl mx-auto">
                {/* Decorative circles */}
                {/* <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#D4AF37]/10 blur-3xl" />
                <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#D4AF37]/10 blur-3xl" /> */}

                <div className="relative">

                    {/* Heading */}
                    <div className="mx-auto mb-5 max-w-2xl text-center">
                        <span className="inline-flex rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/10 px-4 py-2 text-xs font-bold uppercase tracking-[2px] text-[#D4AF37] shadow-[0_5px_10px_rgba(0,0,0,0.15),inset_0_2px_4px_rgba(255,255,255,0.9),inset_0_-2px_4px_rgba(184,154,50,0.3)] 
                               ">
                            Why Choose K-Wear clothes?
                        </span>

                        <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#242424]  lg:text-6xl">
                            Shopping Made
                            <span className="text-[#D4AF37]"> Better.</span>
                        </h2>

                        <p className="mt-3 text-base leading-7 text-[#77715F] sm:text-md">
                            More than just shopping. We bring you great value, quality products, and a seamless shopping experience.
                        </p>
                    </div>

                    {/* Feature Cards */}
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {features.map((item) => (
                            <div
                                key={item.title}
                                className="group flex gap-3 rounded-2xl border border-[#D4AF37]/20 bg-white p-5  shadow-[0_5px_10px_rgba(0,0,0,0.15),inset_0_2px_4px_rgba(255,255,255,0.9),inset_0_-2px_4px_rgba(184,154,50,0.3)]  transition-all duration-300 hover:-translate-y-2 hover:border-[#D4AF37] hover:shadow-xl hover:shadow-[#D4AF37]/10 "
                            >
                                {/* Icon */}

                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FFF9E8] via-[#D4AF37]/20 to-[#B89A32]/30 text-3xl 
                                shadow-[0_5px_10px_rgba(0,0,0,0.15),inset_0_2px_4px_rgba(255,255,255,0.9),inset_0_-2px_4px_rgba(184,154,50,0.3)] 
                                transition-all duration-300 group-hover:-translate-y-1 group-hover:rotate-6 group-hover:scale-110 group-hover:shadow-[0_9px_16px_rgba(0,0,0,0.2),inset_0_2px_5px_rgba(255,255,255,0.9)]">
                                    {item.icon}
                                </div>


                                {/* Content */}
                                <div className="flex flex-col">

                                    <h3 className="mt-1 text-lg font-bold text-[#D4AF37] sm:text-xl">
                                        {item.title}
                                    </h3>

                                    <p className="mt-1 text-xs font-medium text-[#77715F] sm:text-sm">
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Bottom Message */}
                    {/* <div className="mt-16 flex flex-col items-center justify-between gap-5 rounded-2xl bg-[#B89A32] px-7 py-8 sm:flex-row sm:px-10">
                    <div>
                        <h3 className="text-2xl font-bold text-white">
                            Ready to explore K-Cart?
                        </h3>
                        <p className="mt-2 text-sm text-white/60">
                            Find something you'll love today.
                        </p>
                    </div>

                    <button className="rounded-full bg-[#D4AF37] px-7 py-3 font-semibold text-white transition hover:bg-[#B89A32]">
                        Explore Products →
                    </button>
                </div> */}

                </div>
            </div>
        </section>
    );
}
