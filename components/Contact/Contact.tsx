'use client';

import React, { useState } from "react";
import { ArrowUpRight, ArrowRight, Mail, Phone } from "lucide-react";

const contactInfo = [
    {
        label: "WRITE TO US",
        value: "hello@forma.studio",
        description: "For new projects, collaborations, or just a hello.",
        href: "mailto:hello@forma.studio",
        icon: Mail,
    },
    {
        label: "GIVE US A CALL",
        value: "+44 (0)20 7946 0824",
        description: "Monday–Friday, 9:00–18:00 · London time",
        href: "tel:+442079460824",
        icon: Phone,
    },
];

const inquiryTypes = ["A new project", "A collaboration", "Something else"];

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        company: "",
        inquiry: "A new project",
        message: "",
        privacy: false,
    });

    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        const checked = (e.target as HTMLInputElement).checked;

        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        // Connect your backend or email service here.
        console.log("Contact enquiry:", formData);
        setSubmitted(true);
    };

    return (
        <>
            <section className="px-5 w-full py-16 lg:py-20 ">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-6 flex items-center gap-3">
                        <div className="h-0.5 w-7 bg-[#292B67]" />
                        <span className="font-inter text-xs font-medium tracking-[3px] text-[#292B67]">
                            GET IN TOUCH
                        </span>
                    </div>

                    <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-16">

                        <h1 className="font-['Lora'] text-4xl font-bold leading-tight gold-text sm:text-5xl lg:text-[56px]">
                            Good things start
                            <br className="hidden sm:block" />
                            with a conversation.
                        </h1>

                        <div className="flex flex-col gap-5 pb-2">
                            <p className="font-inter text-sm leading-7 text-gray-500 sm:text-base">
                                Have a project in mind or a question for us?
                                We&apos;re all ears. Let&apos;s make something meaningful,
                                together.
                            </p>

                            <div className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-gray-500" />
                                <span className="font-inter text-xs text-gray-500">
                                    A real person. A reply within 2 working days.
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="grid w-full max-w-7xl mx-auto xl:px-0 px-5 grid-cols-1 gap-12  lg:grid-cols-[0.8fr_1.5fr] lg:gap-14">

                {/* Left Contact Information */}
                <aside className="flex flex-col gap-8 pt-2 ">

                    <div className="flex flex-col gap-3">
                        <h2 className="font-['Roboto_Condensed'] text-4xl leading-tight gold-text">
                            A small studio.
                            <br />
                            An open door.
                        </h2>

                        <p className="font-['Roboto_Condensed'] text-base leading-6 text-neutral-500">
                            We&apos;re an independent design studio shaping
                            thoughtful brands and digital experiences.
                        </p>
                    </div>

                    {contactInfo.map((item) => {
                        return (
                            <div
                                key={item.label}
                                className="flex flex-col gap-2 border-b border-neutral-300 pb-7"
                            >
                                <span className="font-inter text-xs tracking-wider gold-text">
                                    {item.label}
                                </span>

                                <a
                                    href={item.href}
                                    className="group flex items-center justify-between gap-3 font-['Roboto_Condensed'] text-xl gold-text"
                                >
                                    {item.value}
                                    <ArrowUpRight
                                        size={19}
                                        className="shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                                    />
                                </a>

                                <p className="font-inter text-xs leading-5 text-neutral-500">
                                    {item.description}
                                </p>
                            </div>
                        );
                    })}

                    <div className="flex flex-col gap-3">
                        <a
                            href="https://www.google.com/maps"
                            target="_blank"
                            rel="noreferrer"
                            className="group block overflow-hidden rounded-sm"
                        >
                            <img
                                src="https://placehold.co/600x300?text=Studio+Location"
                                alt="k-wear clothes collection"
                                className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                        </a>

                        <div className="flex items-start justify-between gap-3">
                            <div className="flex flex-col gap-1">
                                <p className="font-inter text-xs text-[#292B67]">
                                    24 Redchurch Street, London E2 7DP
                                </p>
                                <p className="font-inter text-xs text-neutral-500">
                                    Good coffee. Visits by appointment.
                                </p>
                            </div>

                            <a
                                href="https://www.google.com/maps"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Open location in Google Maps"
                            >
                                <ArrowUpRight size={19} className="text-[#292B67]" />
                            </a>
                        </div>
                    </div>
                </aside>

                <div className="h-fit rounded-sm border border-neutral-300 bg-[#F8F7F4] p-6 sm:p-10 lg:p-10">

                    <div className="mb-7 flex flex-col gap-2.5">
                        <h2 className="font-['Roboto_Condensed'] text-3xl gold-text">
                            Tell us what you have in mind.
                        </h2>

                        <p className="font-inter text-xs leading-5 text-neutral-500">
                            A few details are all we need to get the
                            conversation started. * Required
                        </p>
                    </div>

                    {submitted && (
                        <div className="mb-6 border border-green-200 bg-green-50 p-4 text-sm text-green-700">
                            Your enquiry has been validated. Connect a backend
                            to deliver your message.
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="flex flex-col gap-6">

                        {/* Name and Email */}
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                            <div className="flex flex-col gap-2.5">
                                <label className="font-inter text-xs font-medium text-zinc-800">
                                    Your name <span className="text-neutral-500">*</span>
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Alex Taylor"
                                    required
                                    className="h-12 w-full rounded-sm border border-neutral-300 bg-white px-4 font-inter text-sm outline-none transition-colors focus:border-[#292B67]"
                                />
                            </div>

                            <div className="flex flex-col gap-2.5">
                                <label className="font-inter text-xs font-medium text-zinc-800">
                                    Email address <span className="text-neutral-500">*</span>
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="alex@company.com"
                                    required
                                    className="h-12 w-full rounded-sm border border-neutral-300 bg-white px-4 font-inter text-sm outline-none transition-colors focus:border-[#292B67]"
                                />
                            </div>
                        </div>

                        {/* Company */}
                        <div className="flex flex-col gap-2.5">
                            <label className="font-inter text-xs font-medium text-zinc-800">
                                Company or organisation
                                <span className="font-normal text-neutral-500">
                                    {" "}(optional)
                                </span>
                            </label>

                            <input
                                type="text"
                                name="company"
                                value={formData.company}
                                onChange={handleChange}
                                placeholder="Where you're making things happen"
                                className="h-12 w-full rounded-sm border border-neutral-300 bg-white px-4 font-inter text-sm outline-none transition-colors focus:border-[#292B67]"
                            />
                        </div>

                        <div className="flex flex-col gap-3">
                            <label className="font-inter text-xs font-medium text-zinc-800">
                                What brings you here? *
                            </label>

                            <div className="flex flex-wrap gap-2">
                                {inquiryTypes.map((type) => (
                                    <button
                                        key={type}
                                        type="button"
                                        onClick={() =>
                                            setFormData((prev) => ({
                                                ...prev,
                                                inquiry: type,
                                            }))
                                        }
                                        className={`rounded-full border px-4 py-3 font-inter text-xs transition-all duration-300 ${formData.inquiry === type
                                                ? "border-[#D4AF37] bg-[#D4AF37] text-white"
                                                : "border-neutral-300 bg-transparent text-zinc-800 hover:border-[#292B67]"
                                            }`}
                                    >
                                        {type}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="flex flex-col gap-2.5">
                            <label className="font-inter text-xs font-medium text-zinc-800">
                                Your message *
                            </label>

                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                rows={5}
                                placeholder="Tell us a little about your idea, timeline, or what you're curious about..."
                                className="w-full resize-y rounded-sm border border-neutral-300 bg-white p-4 font-inter text-sm outline-none transition-colors focus:border-[#292B67]"
                            />
                        </div>

                        <label className="flex cursor-pointer items-start gap-2.5">
                            <input
                                type="checkbox"
                                name="privacy"
                                checked={formData.privacy}
                                onChange={handleChange}
                                required
                                className="mt-0.5 h-4 w-4 shrink-0 accent-[#292B67]"
                            />

                            <span className="font-inter text-xs leading-5 text-neutral-500">
                                I agree to the{" "}
                                <a
                                    href="/privacy-policy"
                                    className="text-zinc-800 underline underline-offset-2"
                                >
                                    Privacy Policy
                                </a>{" "}
                                and consent to being contacted about my enquiry.
                            </span>
                        </label>

                        <button
                            type="submit"
                            className="flex h-14 w-full items-center justify-between rounded-sm bg-[#D4AF37] px-5 font-['Roboto_Condensed'] text-sm font-semibold text-white transition-all duration-300 hover:bg-[#BDB76B]"
                        >
                            Send message
                            <ArrowRight size={19} />
                        </button>
                    </form>
                </div>
            </section>
        </>
    );
}
