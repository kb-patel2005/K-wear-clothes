import Link from "next/link";

interface Properties {
    link: string;
    heading: string;
    paragraph: string;
    draft: string
}

export default function PrivacyHero({ link, heading, paragraph, draft }: Properties) {
    return (
        <section className="w-full pt-12 pb-12 bg-[#FAF8F0]">
            <div className="max-w-7xl mx-auto">
                <div
                    aria-label="Breadcrumb"
                    className="mb-4 text-sm leading-5 text-primary"
                >
                    <Link href="/" className="hover:underline">
                        Home
                    </Link>
                    <span className="mx-2">/</span>
                    <span>Legal</span>
                    <span className="mx-2">/</span>
                    <span aria-current="page" className="text-[#D4AF37]">{link}</span>
                </div>

                <h1 className="font-['Lora'] text-4xl font-extrabold leading-tight md:text-5xl text-[#D4AF37]">
                    {heading}
                </h1>

                <p className="mt-4 font-['Roboto'] max-w-3xl text-lg leading-6 text-[#4A4A4A]">
                    {paragraph}
                    {/* Your trust is part of everything we do. Learn how K-Wears
                    handles your personal information when you browse, shop
                    and connect with us. */}
                </p>

                <div className="mt-4 inline-flex rounded-md text-[#4A4A4A] border border-[#D4AF37] px-3 py-2">
                    <span className="text-xs font-semibold leading-5 text-[#CE8946]">
                        {draft}
                        {/* DRAFT FOR REVIEW • Updated 30 November 2026 */}
                    </span>
                </div>
            </div>
        </section>
    );
}