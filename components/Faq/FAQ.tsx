'use client';

import React, { useMemo, useState } from "react";
import { Search, Plus, Minus, MessageCircle, Headphones } from "lucide-react";

export const faqData = [
    {
        category: "Orders",
        question: "How can I place an order?",
        answer: "Browse our products, select your preferred item, add it to your cart, and proceed to checkout to complete your order."
    },
    {
        category: "Orders",
        question: "Can I modify or cancel my order?",
        answer: "You can contact our support team as soon as possible to request an order modification or cancellation. Requests depend on the order's processing status."
    },
    {
        category: "Payments",
        question: "What payment methods do you accept?",
        answer: "Available payment methods are displayed during checkout. You can select from the options supported for your order."
    },
    {
        category: "Payments",
        question: "Is my payment information secure?",
        answer: "We take payment security seriously and use supported payment processing services to help protect your transaction."
    },
    {
        category: "Shipping",
        question: "How long does delivery take?",
        answer: "Delivery time depends on your location and product availability. You can check the estimated delivery details during checkout."
    },
    {
        category: "Shipping",
        question: "How can I track my order?",
        answer: "Once your order is shipped, tracking details will be shared through the contact information provided during checkout, where available."
    },
    {
        category: "Returns",
        question: "Can I return or exchange a product?",
        answer: "Return and exchange eligibility depends on the product and our return policy. Please contact support with your order details for assistance."
    },
    {
        category: "Returns",
        question: "What should I do if I receive a damaged product?",
        answer: "Contact our support team with your order details and clear photos of the issue so we can help you with the next steps."
    },
    {
        category: "Account",
        question: "Do I need an account to shop?",
        answer: "Creating an account helps you manage your orders and account details. Available checkout options will be shown on the website."
    }
];

const categories = ["All", "Orders", "Payments", "Shipping", "Returns", "Account"];

export default function FAQ() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [activeIndex, setActiveIndex] = useState(0);
    const [search, setSearch] = useState("");

    const filteredFAQs = useMemo(() => {
        return faqData.filter((item) => {
            const matchesCategory =
                activeCategory === "All" || item.category === activeCategory;

            const matchesSearch =
                item.question.toLowerCase().includes(search.toLowerCase()) ||
                item.answer.toLowerCase().includes(search.toLowerCase());

            return matchesCategory && matchesSearch;
        });
    }, [activeCategory, search]);

    return (
        <main className="min-h-screen bg-[#FAFAF8] text-[#242424]">

            {/* Hero Section */}
            <section className="relative  px-5 py-20 text-center">
                <div className="absolute -right-10 -top-0 h-64 w-64 rounded-full bg-[#D4AF37]/40 blur-3xl" />
                <div className="absolute bottom-0 -left-20 h-64 w-64 rounded-full bg-[#D4AF37]/40 blur-3xl" />


                <div className="relative mx-auto max-w-5xl">
                    <span className="mb-6 inline-flex rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-5 py-2 text-xs font-bold uppercase tracking-[2px] text-[#D4AF37]">
                        Help Center
                    </span>

                    <h1 className="mb-5 text-4xl font-bold text-[#D4AF37] sm:text-5xl lg:text-6xl">
                        Frequently Asked <span className="text-[#D4AF37]">Questions</span>
                    </h1>

                    <p className="mx-auto max-w-4xl text-sm leading-7 text-[#D4AF37] sm:text-base">
                        Find answers to common questions about orders, payments,
                        shipping, returns, and more.
                    </p>

                    <div className="mx-auto mt-9 flex max-w-xl items-center gap-3 rounded-2xl border border-white/10 bg-white px-4 py-4 shadow-xl">
                        <Search className="shrink-0 text-[#B89A32]" size={21} />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                setActiveIndex(-1);
                            }}
                            placeholder="Search your questions..."
                            className="w-full bg-transparent text-sm text-[#242424] outline-none placeholder:text-gray-400"
                        />
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="mx-auto max-w-7xl px-5  sm:px-8 ">

                <div className="mb-12 text-center">
                    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#B89A32]">
                        Got Questions?
                    </p>
                    <h2 className="text-3xl font-bold sm:text-4xl">
                        We're Here to <span className="text-[#B89A32]">Help</span>
                    </h2>
                    <p className="mt-3 text-sm text-gray-500">
                        Explore our frequently asked questions below.
                    </p>
                </div>

                {/* Category Filters */}
                <div className="mb-10 flex flex-wrap justify-center gap-3">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => {
                                setActiveCategory(category);
                                setActiveIndex(0);
                            }}
                            className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${activeCategory === category
                                    ? "border-[#D4AF37] bg-[#D4AF37] text-[#242424] shadow-lg shadow-[#D4AF37]/20"
                                    : "border-gray-200 bg-white text-gray-600 hover:border-[#D4AF37] hover:text-[#B89A32]"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Accordion */}
                <div className="mx-auto max-w-4xl space-y-4">
                    {filteredFAQs.length > 0 ? (
                        filteredFAQs.map((item, index) => (
                            <div
                                key={item.question}
                                className="overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-white shadow-sm transition-all duration-300 hover:border-[#D4AF37]/60 hover:shadow-md"
                            >
                                <button
                                    onClick={() =>
                                        setActiveIndex(activeIndex === index ? -1 : index)
                                    }
                                    className="flex w-full items-center justify-between gap-5 p-5 text-left sm:p-6"
                                >
                                    <div>
                                        <span className="mb-2 block text-[10px] font-bold uppercase tracking-[2px] text-[#B89A32]">
                                            {item.category}
                                        </span>
                                        <h3 className="text-sm font-bold leading-6 sm:text-base">
                                            {item.question}
                                        </h3>
                                    </div>

                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#D4AF37]/10 text-[#B89A32]">
                                        {activeIndex === index ? (
                                            <Minus size={18} />
                                        ) : (
                                            <Plus size={18} />
                                        )}
                                    </span>
                                </button>

                                <div
                                    className={`grid transition-all duration-300 ${activeIndex === index
                                            ? "grid-rows-[1fr]"
                                            : "grid-rows-[0fr]"
                                        }`}
                                >
                                    <div className="overflow-hidden">
                                        <p className="border-t border-gray-100 px-5 py-5 text-sm leading-7 text-gray-500 sm:px-6">
                                            {item.answer}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="rounded-2xl border border-dashed border-[#D4AF37]/40 bg-white py-14 text-center">
                            <Search className="mx-auto mb-4 text-[#B89A32]" size={30} />
                            <h3 className="font-bold">No questions found</h3>
                            <p className="mt-2 text-sm text-gray-500">
                                Try searching with a different keyword.
                            </p>
                        </div>
                    )}
                </div>
            </section>

        </main>
    );
}
