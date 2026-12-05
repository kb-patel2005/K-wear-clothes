import React, { Suspense } from 'react';
import Gallary from '@/components/Home/Gallary';
import Products from '@/components/category/Products';

type PageProps = {
    params: Promise<{ slug: string }>;
};

const images = [
    { id: 1, src: '/t-shirt.1.png' },
    { id: 2, src: '/t-shirt2.1.png' },
    { id: 3, src: '/t-shirt3.1.png' },
    { id: 8, src: '/t-shirt4.1.png' },
    { id: 4, src: '/t-shirt5.1.png' },
    { id: 5, src: '/T-shirt6.1.png' },
];

async function CategoryProducts({ params }: PageProps) {
    const { slug } = await params;

    return (
        <Products category={slug.replace(/-/g, ' ')} />
    );
}

export default function Page({ params }: PageProps) {
    return (
        <main className="mx-auto w-full">
            
            <Gallary wid="100%" circles={images} />

            <Suspense fallback={<p>Loading products...</p>}>
                <CategoryProducts params={params} />
            </Suspense>
        </main>
    );
}
