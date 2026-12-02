import React from 'react'

interface Feature{
    title: string;
    description: string;
}

interface MoreAboutProduct{
    title: string;
    description: string;
    features: Feature[];
}

export default function MoreAboutProduct({moreAbout}:{moreAbout:MoreAboutProduct}) {
    return (
        <section className='max-w-7xl mx-auto'>
            <div className="mt-6">
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#D4AF37]">
                    Discover More
                </span>

                <h2 className="mt-2 text-3xl font-extrabold text-[#09273A] sm:text-4xl">
                    {moreAbout.title}
                </h2>
            </div>

            {/* Description */}
            <p className="max-w-5xl text-base leading-8 mt-2 text-gray-500">
                {moreAbout.description}
            </p>

            {/* Features */}
            <div className="mt-4 flex flex-col gap-4">

                {moreAbout.features.map((feature, index) => (
                    <div
                        key={feature.title}
                        className="group flex items-start gap-4 rounded-2xl transition-all duration-300"
                    >
                        {/* Bullet */}
                        <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#D4AF37]/10 text-[#D4AF37] transition-all duration-300 group-hover:bg-[#09273A] group-hover:text-white">
                            <span className="text-sm font-bold">
                                {index + 1}
                            </span>
                        </div>

                        {/* Content */}
                        <div className="flex-1">
                            <h3 className="text-lg font-bold text-[#09273A]">
                                {feature.title}
                            </h3>

                            <p className="max-w-4xl text-sm leading-7 text-gray-500">
                                {feature.description}
                            </p>
                        </div>
                    </div>
                ))}

            </div>
        </section>
    )
}
