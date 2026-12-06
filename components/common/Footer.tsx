'use client'

import React from "react";
import Image from "next/image";
import { Mail, Phone, MapPin, Globe } from "lucide-react";
import Link from "next/link";

const Footer = () => {
    return (
        <footer className="w-full border-t border-t-amber-300 bg-gradient-to-b px-5 from-new-background via-white to-new-background">

            <div className="mx-auto max-w-7xl py-12">

                {/* <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr] lg:gap-8"> */}
                <div className="flex justify-between flex-wrap gap-6 lg:gap-20">

                    {/* Brand */}
                    <div className="flex flex-col gap-0">
                        <Image
                            src="/k-wearlogo.png"
                            alt="K-wear"
                            width={120}
                            height={50}
                            className="object-contain"
                        />
                        <h2 className="font-['Qwigley'] text-xl text-[#D4AF37]">
                            K-Wears
                        </h2>

                        <p className="text-base text-neutral-600">
                            We provide best services
                        </p>

                        {/* Social Links */}
                        <div className="mt-2 flex items-center gap-3">
                            {[Globe].map((Icon: React.FC<{ size?: number }>, index: number) => (
                                <a
                                    key={index}
                                    href="#"
                                    aria-label={`Social link ${index + 1}`}
                                    className="flex h-8 w-8 items-center justify-center rounded-full bg-new-primary text-black transition hover:-translate-y-1 hover:opacity-80"
                                >
                                    <Icon size={16} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="flex gap-10 sm:flex-row sm:gap-20 lg:gap-40">
                        <div>
                            <h3 className="mb-5 text-2xl font-bold text-[#D4AF37]">
                                Quick links
                            </h3>

                            <ul className="flex flex-col gap-4 text-sm text-Grays-Black">
                                <li><Link href="/" className="transition hover:text-[#D4AF37]">Home</Link></li>
                                <li><Link href="/about" className="transition hover:text-[#D4AF37]">About</Link></li>
                                <li><Link href="/products" className="transition hover:text-[#D4AF37]">Products</Link></li>
                                <li><Link href="/contact" className="transition hover:text-[#D4AF37]">Contact</Link></li>
                            </ul>
                        </div>

                        {/* Who We Are */}
                        <div>
                            <h3 className="mb-5 text-2xl font-bold text-[#D4AF37]">
                                Who are we
                            </h3>

                            <ul className="flex flex-col gap-4 text-sm text-Grays-Black">
                                <li><a href="/career" className="transition hover:text-[#D4AF37]">Career</a></li>
                                <li><a href="/privacy-policy" className="transition hover:text-[#D4AF37]">Privacy Policy</a></li>
                                <li><a href="/faq" className="transition hover:text-[#D4AF37]">FAQs</a></li>
                                <li><a href="/terms-condition" className="transition hover:text-[#D4AF37]">Terms & conditions </a></li>
                            </ul>
                        </div>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="mb-5 text-2xl font-bold text-[#D4AF37]">
                            Contact for us
                        </h3>

                        <div className="flex flex-col gap-5 text-sm text-Grays-Black">

                            <a
                                href="mailto:krishpatel1181@gmail.com"
                                className="flex items-center gap-2 break-all transition hover:text-[#D4AF37]"
                            >
                                <Mail size={20} className="shrink-0" />
                                krishpatel1181@gmail.com
                            </a>

                            <a
                                href="tel:+919106393906"
                                className="flex items-center gap-2 transition hover:text-[#D4AF37]"
                            >
                                <Phone size={20} className="shrink-0" />
                                +91 9106393906
                            </a>

                            <div className="flex items-start gap-2">
                                <MapPin size={20} className="shrink-0" />

                                <p className="leading-6">
                                    Kathwada Road, New Naroda,
                                    Ahmedabad, Gujarat, India
                                </p>
                            </div>

                        </div>
                    </div>

                </div>

                {/* Copyright */}
                <div className="mt-12 border-t border-new-secondary pt-6 text-center">
                    <p className="text-sm text-neutral-600">
                        © 2026 K-Wears. All rights reserved.
                    </p>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
