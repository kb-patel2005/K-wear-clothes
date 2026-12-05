import CTA from '@/components/Home/CTA'
import Testimonials from '@/components/Home/Testimonials'
import ProductDisplay from '@/components/Product/ProductDisplay'
import RelatedProducts from '@/components/Product/RelatedProduct'
import { Suspense } from 'react'
import type { Metadata } from "next";
import { connection } from 'next/server'

type PageProps = {
    params: Promise<{ slug: string }>;
    searchParams: Promise<{ category?: string }>;
};

export async function generateMetadata({
    params,
}: PageProps): Promise<Metadata> {
    const { slug } = await params;

    const productName = slug
        .replace(/-/g, " ")
        .replace(/\b\w/g, (char) => char.toUpperCase());

    const title = `${productName} | K-Wear Clothes`;

    const description =
        `Explore ${productName} at K-Wear Clothes. Discover stylish, comfortable, and quality clothing.`;

    const baseUrl = "https://kwearclothes.com";

    return {
        title,
        description,
        alternates: {
            canonical: `${baseUrl}/product/${slug}`,
        },
        openGraph: {
            title,
            description,
            url: `${baseUrl}/product/${slug}`,
            siteName: "K-Wear Clothes",
            images: ["/og-image.jpg"],
            locale: "en_IN",
            type: "website",
        },
    };
}

async function DynamicMarker() {
    await connection();
    return null;
}

export default async function Page({ params, searchParams }: PageProps) {
     const { slug } = await params;
    const { category } = await searchParams;
    return (
        <>
            <Suspense fallback={null}>
                <DynamicMarker />
            </Suspense>
            <Suspense fallback={<p>Loading product...</p>}>
                <ProductDisplay id={slug} />;
            </Suspense>

            <RelatedProducts category={category || 'T-shirts'} />

            <Testimonials />
            <CTA />
        </>
    );
}
