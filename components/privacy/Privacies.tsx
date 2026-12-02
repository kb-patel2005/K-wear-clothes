"use client";

import { useEffect, useState } from "react";

export interface Sector{
    id: string;
    title: string;
    para: string[];
}


export default function Privacies({data}:{data:Sector[]}) {
    const [active, setActive] = useState(data[0].id);

    useEffect(() => {
        const handleScroll = () => {
            const offset = 120;
            let current = data[0].id;

            for (const section of data) {
                const element = document.getElementById(section.id);

                if (!element) continue;

                if (element.getBoundingClientRect().top <= offset) {
                    current = section.id;
                } else {
                    break;
                }
            }

            // Activate the last section when the page reaches the bottom.
            const atBottom =
                window.innerHeight + window.scrollY >=
                document.documentElement.scrollHeight - 2;

            if (atBottom) {
                current = data[data.length - 1].id;
            }

            setActive(current);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });
        window.addEventListener("resize", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleScroll);
        };
    }, []);

    const goToSection = (id: string) => {
        setActive(id);

        document.getElementById(id)?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    return (

        <section className="w-full py-12 bg-[#FFFFE3]">
            <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 lg:gap-12">
                {/* Sidebar */}
                <aside className="w-full lg:w-60 shrink-0">
                    <nav className="lg:sticky lg:top-24">
                        <h2 className="text-xs font-bold text-[#D4AF37] mb-2">
                            ON THIS PAGE
                        </h2>

                        {data.map((section:Sector, index:number) => (
                            <button
                                key={section.id}
                                onClick={() => goToSection(section.id)}
                                aria-current={
                                    active === section.id ? "location" : undefined
                                }
                                className={`block w-full text-left px-3 py-2 rounded-md text-sm leading-6 ${active === section.id
                                    ? "bg-new-background font-bold outline outline-[#D4AF37] bg-[#FDFBD4] text-[#CE8946]"
                                    : "font-medium hover:bg-new-background"
                                    }`}
                            >
                                {String(index + 1).padStart(2, "0")} {section.title}
                            </button>
                        ))}
                    </nav>
                </aside>

                {/* Policy content */}
                <article className="flex-1 min-w-0 flex flex-col gap-8">
                    {data.map((section, index) => (
                        <section
                            key={section.id}
                            id={section.id}
                            className={`scroll-mt-24 ${index != data.length - 1 ? "border-b border-[#D4AF37]" : ""} pb-7`}
                        >
                            <h2 className="text-2xl font-bold text-[#D4AF37] leading-10 ">
                                {String(index + 1).padStart(2, "0")} {section.title}
                            </h2>
                            {section.para.map((paragraph: string, index: number) => (
                                <p
                                    key={index}
                                    className="text-sm font-normal text-[#4A4A4A] text-primary pt-1.5"
                                >
                                    {paragraph}
                                </p>
                            ))}
                        </section>
                    ))}
                </article>
            </div>
        </section>

    );
}