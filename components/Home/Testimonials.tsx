
import React from "react";

const testimonials = [
    {
        id: 1,
        name: "Krish Patel",
        role: "Assistant Manager",
        date: "24 Oct, 2025",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmsbdP_wezz7_tdFOYh0mzztBsix6DigXZ6Ahscm3xBw&s=10",
        review:
            "Excellent product quality! The item arrived on time and exactly as described. Highly recommended.",
    },
    {
        id: 2,
        name: "Rahul Sharma",
        role: "Business Owner",
        date: "24 Oct, 2025",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaTsOne-QQVCKiBxHh2l2Q-CKFjX0zS2hHcjCEgCf1rQ&s=10",
        review:
            "The product exceeded my expectations. Packaging was secure and the quality is outstanding.",
    },
    {
        id: 3,
        name: "Priya Patel",
        role: "Customer",
        date: "20 Oct, 2025",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCizfo8BGmX9hH8NrnuekcJSRMdfuo43UQcU2xE2OaCQ&s=10",
        review:
            "Amazing experience! The product quality and overall service were excellent. Will definitely shop again.",
    },
    {
        id: 4,
        name: "Amit Verma",
        role: "Regular Customer",
        date: "18 Oct, 2025",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWnZHP8UluJomi7P1D2xx1MVrsy-hNuAfJT6H6ywzVfw&s=102",
        review:
            "Great value for money! The quality is impressive, and the entire shopping experience was smooth.",
    },
    {
        id: 5,
        name: "Neha Shah",
        role: "Fashion Enthusiast",
        date: "15 Oct, 2025",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIYWkg9Nh_jRfYTDqkp_jTniVGjaCqmRZ03ooEoyIMxg&s=10",
        review:
            "Beautiful collection with premium quality. Everything was exactly as shown on the website.",
    },
    {
        id: 6,
        name: "Vishal Mehta",
        role: "Verified Customer",
        date: "12 Oct, 2025",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaU1XlcYDkotc5-QZbtIvcQ_UCAvIMegFFbKqyyJoxjA&s=10",
        review:
            "Very satisfied with my purchase. The packaging was excellent and delivery was right on time.",
    },
];

const Testimonials = () => {
    // Duplicate cards for seamless infinite scrolling
    const infiniteReviews = [...testimonials, ...testimonials];

    return (
        <section className="w-full overflow-hidden py-12">

            {/* Heading */}
            <div className="mb-10 text-center">
                <span className="text-sm font-semibold uppercase tracking-[3px] px-6 py-2 border-2 border-[#D4AF37] rounded-full text-[#B89A32]">
                    Testimonials
                </span>

                <h2 className="mt-6 text-3xl font-bold text-[#D4AF37] sm:text-4xl">
                    Our Customers Reviews
                </h2>

                <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#77715F] sm:text-base">
                    Discover what our customers think about our products
                    and shopping experience.
                </p>
            </div>

            {/* Infinite Slider */}
            {/* Main Reviews Container */}
            <div className="w-full overflow-hidden">
                <div className="flex w-max animate-testimonial-scroll gap-5">
                    {[...testimonials, ...testimonials].map((item, index) => (
                        <div
                            key={`${item.id}-${index}`}
                            className="flex h-56 w-[340px] shrink-0 flex-col justify-between rounded-[20px]  shadow-[0_5px_10px_rgba(0,0,0,0.15),inset_0_2px_4px_rgba(255,255,255,0.9),inset_0_-2px_4px_rgba(184,154,50,0.3)]  border border-[#D4AF37]/40 p-6 sm:w-96"
                        >
                            <div className="flex flex-col gap-4">
                                <div className="flex items-center justify-between">
                                    <span className="text-lg tracking-wide text-[#D4AF37]">
                                        ★★★★★
                                    </span>
                                    <span className="text-xs text-[#242424]">
                                        {item.date}
                                    </span>
                                </div>

                                <p className="line-clamp-3 text-sm leading-6 text-neutral-600">
                                    "{item.review}"
                                </p>
                            </div>

                            <div className="flex items-center gap-3">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="h-10 w-10 rounded-full object-cover"
                                />
                                <div>
                                    <h3 className="font-bold text-[#242424]">
                                        {item.name}
                                    </h3>
                                    <p className="text-xs text-[#B89A32]">
                                        {item.role}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
