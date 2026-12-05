import React, { Suspense } from 'react';
import Gallary from '@/components/Home/Gallary';
import Products from '@/components/category/Products';
import { connection } from 'next/server';

type PageProps = {
    params: Promise<{ slug: string }>;
};

const images = [
    { id: 1, src: '/T-shirt.png' },
    { id: 2, src: '/T-shirt2.png' },
    { id: 3, src: '/T-shirt3.png' },
    { id: 8, src: '/T-shirt4.png' },
    { id: 4, src: '/T-shirt5.png' },
    { id: 5, src: '/T-shirt6.png' },
];

async function DynamicMarker() {
    await connection();
    return null;
}

async function CategoryProducts({ params }: PageProps) {
    const { slug } = await params;

    return (
        <Products category={slug.replace(/-/g, ' ')} />
    );
}

export default function Page({ params }: PageProps) {
    return (
        <main className="mx-auto w-full">
            <Suspense fallback={null}>
                <DynamicMarker />
            </Suspense>
            <Gallary wid="100%" circles={images} />

            <Suspense fallback={<p>Loading products...</p>}>
                <CategoryProducts params={params} />
            </Suspense>
        </main>
    );
}
