
import React from 'react'
import Gallary from '@/components/Home/Gallary'
import TShirtProducts from '@/components/category/Products';
import Products from '@/components/category/Products';
import { Metadata } from 'next';


type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  return {
    title: `our ${slug} collection explore clothes`,
    description: `our ${slug} collection explore clothes. Below listed all the ${slug} whose are on k-wears clothes platform.start your shopping with seamless experience.`,
    openGraph: {
      title: `our ${slug} collection explore clothes | k-wear clothes`,
      description: `our ${slug} collection explore clothes. Below listed all the ${slug} whose are on k-wears clothes platform.start your shopping with seamless experience.`,
      url: "https://kwearclothes.com",
      siteName: "K-Wear Clothes",
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: "K-wear clothes collection",

        }],
      locale: "in",
      type: "website"
    }
  };
}

const images = [
  {
    id: 1,
    src: "/T-shirt.png"
  },
  {
    id: 2,
    src: "/T-shirt2.png"
  },
  {
    id: 3,
    src: "/T-shirt3.png"
  },
  {
    id: 8,
    src: "/T-shirt4.png"
  },
  {
    id: 4,
    src: "/T-shirt5.png"
  },
  {
    id: 5,
    src: "/T-shirt6.png"
  }
];

export default function page() {
  return (
    <main className='mx-auto w-full'>
      <Gallary wid='100%' circles={images} />
      <Products />
    </main>
  )
}
