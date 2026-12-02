import CTA from '@/components/Home/CTA'
import Testimonials from '@/components/Home/Testimonials'
import ProductDisplay from '@/components/Product/ProductDisplay'
import RelatedProducts from '@/components/Product/RelatedProduct'
import JsonLd from '@/components/seo/JsonLD'
import { Metadata } from 'next'
import React from 'react'

type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ category?: string }>;
};

export async function generateMetadata({
  params,
  searchParams,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const { category } = await searchParams;

  const title = slug.replace(/-/g, " ");

  return {
    title: `${title} | K-wear Clothes`,
    description: `explore ${title} from our ${category} collection at K-Wear Clothes. Designed for style, comfort, and quality, perfect for everyday wear and special occasions.`,
  };
}

export default async function page(
  { params, searchParams }: { params: Promise<{ slug: string }>, searchParams: Promise<{ category: string }> }
) {

  const { slug } = await params;
  const { category } = await searchParams;

  const response = await fetch(
    `/api/products/${slug}`,
    { cache: 'no-store' }
  );

  const result = await response.json();
  const product = result.product;

  const productSchema = product ? {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.shortDescription,
    image: product.images,
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: product.discountPrice,
      url: `https://www.yourdomain.com/product/${slug}`,
      availability: "https://schema.org/InStock",
    },
  } : null;


  return (
    <main>
      {productSchema && <JsonLd data={productSchema} />}
      <ProductDisplay id={slug} />
      <RelatedProducts category={category} />
      <Testimonials />
      <CTA />
    </main>
  )
}
