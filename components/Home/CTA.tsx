import React from "react";

const CTA = () => {
    
    return (
        <section className="bg-[#FAF8F0] px-5 py-12 sm:px-10 lg:px-20 ">
            <div className="relative overflow-hidden rounded-3xl max-w-7xl lg:mx-auto border-1 border-[#D4AF37] py-12 text-center  shadow-[0_5px_10px_rgba(0,0,0,0.15),inset_0_2px_4px_rgba(255,255,255,0.9),inset_0_-2px_4px_rgba(184,154,50,0.3)]  sm:px-12">

                {/* Background Effects */}
                <div className="absolute -right-10 -top-0 h-64 w-64 rounded-full bg-[#D4AF37]/40 blur-3xl" />
                <div className="absolute bottom-0 -left-20 h-64 w-64 rounded-full bg-[#D4AF37]/40 blur-3xl" />

                <div className="relative z-10 mx-auto max-w-2xl">

                    <span className="inline-block rounded-full border border-[#D4AF37]/40 px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#D4AF37]">
                        Explore K-wear Collection
                    </span>

                    <h2 className="mt-6 text-3xl font-bold leading-tight text-[#D4AF37] sm:text-4xl md:text-5xl">
                        Ready to Explore Our collections?
                    </h2>

                    <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#D4AF37] sm:text-base">
                        Explore our exclusive collection of premium products,
                        designed with quality, comfort, and elegance in mind.
                    </p>

                    <a
                        href="/products"
                        className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#D4AF37] px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-white hover:text-[#D4AF37] hover:border-2 hover:border-[#D4AF37] hover:shadow-lg"
                    >
                        Explore Our Collection
                        <span className="text-lg">→</span>
                    </a>

                </div>
            </div>
        </section>
    );
};

export default CTA;
