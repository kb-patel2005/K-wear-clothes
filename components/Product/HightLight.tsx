import React from 'react'

interface Highlights{
    title: string;
    value: string;
    description: string;
}

export default function HightLight({highlights}:{highlights: Highlights[]}) {
    return (
        <section className="max-w-7xl mx-auto">

            {/*******************Highlights*************************/}
            <div className="my-6">
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#D4AF37]">
                    Product Information
                </span>

                <h2 className="mt-2 text-3xl font-extrabold text-[#09273A]">
                    Product Highlights
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                    Everything you need to know about this product.
                </p>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 ">

                {highlights.map((item, index) => (
                    <div
                        key={item.title}
                        className="group rounded-2xl border border-gray-100 bg-[#F8F9FA] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/40 hover:bg-white hover:shadow-xl hover:shadow-[#09273A]/5"
                    >
                        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#D4AF37]/10 text-xl font-bold text-[#D4AF37] transition-all duration-300 group-hover:bg-[#09273A] group-hover:text-white">
                            0{index + 1}
                        </div>

                        <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500">
                            {item.title}
                        </h3>

                        <h4 className="mt-2 text-xl font-bold text-[#09273A]">
                            {item.value}
                        </h4>

                        <p className="mt-3 text-sm leading-6 text-gray-500">
                            {item.description}
                        </p>
                    </div>
                ))}

            </div>
        </section>
    )
}
