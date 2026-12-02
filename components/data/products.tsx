import { Product } from "@/redux/features/currentProduct/currentProductSlice";

export const products: Product[] = [
    {
        id: 1,
        title: "Premium Oversized Cotton T-Shirt",
        shortDescription: "Premium breathable cotton with a relaxed oversized fit.",
        originalPrice: 899,
        discountPrice: 599,
        rating: 4.8,
        category: "T-shirt",
        images: [
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1000",
            "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=1000",
        ],
        attributes: [
            {
                title: "Color",
                values: [
                    { name: "White", value: "#ffffff", imageIndex: 0 },
                    { name: "Black", value: "#171717", imageIndex: 1 },
                ],
            },
            {
                title: "Size",
                values: [
                    { name: "S", imageIndex: -1 },
                    { name: "M", imageIndex: -1 },
                    { name: "L", imageIndex: -1 },
                    { name: "XL", imageIndex: -1 },
                    { name: "XXL", imageIndex: -1 },
                ],
            },
        ],
        highlights: [
            {
                title: "Material",
                value: "100% Cotton",
                description: "Soft and breathable fabric",
            },
        ]
    },
    {
        id: 2,
        title: "Classic Regular Fit T-Shirt",
        shortDescription: "A timeless everyday T-shirt with a comfortable regular fit.",
        originalPrice: 699,
        discountPrice: 449,
        rating: 4.6,
        category: "T-shirt",
        images: [
            "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=1000",
        ],
        attributes: [
            {
                title: "Color",
                values: [
                    { name: "Green", value: "#198754", imageIndex: 0 },
                    { name: "Yellow", value: "#EAB308", imageIndex: 0 },
                ],
            },
            {
                title: "Size",
                values: [
                    { name: "S", imageIndex: -1 },
                    { name: "M", imageIndex: -1 },
                    { name: "L", imageIndex: -1 },
                    { name: "XL", imageIndex: -1 },
                ],
            },
        ],
        highlights: [],
    },
    {
        id: 3,
        title: "Essential Black T-Shirt",
        shortDescription: "Minimal solid black T-shirt for effortless everyday styling.",
        originalPrice: 799,
        discountPrice: 499,
        rating: 4.7,
        category: "T-shirt",
        images: [
            "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=1000",
        ],
        attributes: [
            {
                title: "Color",
                values: [
                    { name: "Black", value: "#171717", imageIndex: 0 },
                ],
            },
            {
                title: "Size",
                values: [
                    { name: "M", imageIndex: -1 },
                    { name: "L", imageIndex: -1 },
                    { name: "XL", imageIndex: -1 },
                ],
            },
        ],
        highlights: [],
    },
    {
        id: 4,
        title: "Urban Graphic Print T-Shirt",
        shortDescription: "Modern graphic print designed for casual streetwear.",
        originalPrice: 999,
        discountPrice: 649,
        rating: 4.9,
        category: "T-shirt",
        images: [
            "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=1000",
        ],
        attributes: [
            {
                title: "Color",
                values: [
                    { name: "White", value: "#ffffff", imageIndex: 0 },
                    { name: "Black", value: "#171717", imageIndex: 0 },
                ],
            },
            {
                title: "Size",
                values: [
                    { name: "S", imageIndex: -1 },
                    { name: "M", imageIndex: -1 },
                    { name: "L", imageIndex: -1 },
                    { name: "XL", imageIndex: -1 },
                ],
            },
        ],
        highlights: [],
    },
    {
        id: 5,
        title: "Minimal Beige T-Shirt",
        shortDescription: "Clean minimal design with a soft cotton feel.",
        originalPrice: 749,
        discountPrice: 499,
        rating: 4.5,
        category: "T-shirt",
        images: [
            "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1000",
        ],
        attributes: [
            {
                title: "Color",
                values: [
                    { name: "Beige", value: "#D6C2A1", imageIndex: 0 },
                ],
            },
            {
                title: "Size",
                values: [
                    { name: "S", imageIndex: -1 },
                    { name: "M", imageIndex: -1 },
                    { name: "L", imageIndex: -1 },
                    { name: "XL", imageIndex: -1 },
                ],
            },
        ],
        highlights: [],
    },
    {
        id: 6,
        title: "Premium Polo Collar T-Shirt",
        shortDescription: "Smart casual polo T-shirt with a classic collar.",
        originalPrice: 1199,
        discountPrice: 849,
        rating: 4.8,
        category: "T-shirt",
        images: [
            "https://images.unsplash.com/photo-1625910513413-5fc45e4d7e4b?w=1000",
        ],
        attributes: [
            {
                title: "Color",
                values: [
                    { name: "Blue", value: "#1D4ED8", imageIndex: 0 },
                    { name: "Black", value: "#171717", imageIndex: 0 },
                ],
            },
            {
                title: "Size",
                values: [
                    { name: "M", imageIndex: -1 },
                    { name: "L", imageIndex: -1 },
                    { name: "XL", imageIndex: -1 },
                    { name: "XXL", imageIndex: -1 },
                ],
            },
        ],
        highlights: [],
    },
    {
        id: 7,
        title: "Relaxed Fit Streetwear T-Shirt",
        shortDescription: "Relaxed silhouette for a modern streetwear look.",
        originalPrice: 899,
        discountPrice: 579,
        rating: 4.6,
        category: "T-shirt",
        images: [
            "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=1000",
        ],
        attributes: [
            {
                title: "Color",
                values: [
                    { name: "Brown", value: "#78350F", imageIndex: 0 },
                    { name: "Black", value: "#171717", imageIndex: 0 },
                ],
            },
            {
                title: "Size",
                values: [
                    { name: "S", imageIndex: -1 },
                    { name: "M", imageIndex: -1 },
                    { name: "L", imageIndex: -1 },
                    { name: "XL", imageIndex: -1 },
                ],
            },
        ],
        highlights: [],
    },
    {
        id: 8,
        title: "Everyday Cotton Crew Neck T-Shirt",
        shortDescription: "Versatile crew neck T-shirt for daily comfort.",
        originalPrice: 599,
        discountPrice: 399,
        rating: 4.4,
        category: "T-shirt",
        images: [
            "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=1000",
        ],
        attributes: [
            {
                title: "Color",
                values: [
                    { name: "White", value: "#ffffff", imageIndex: 0 },
                    { name: "Green", value: "#198754", imageIndex: 0 },
                ],
            },
            {
                title: "Size",
                values: [
                    { name: "S", imageIndex: -1 },
                    { name: "M", imageIndex: -1 },
                    { name: "L", imageIndex: -1 },
                    { name: "XL", imageIndex: -1 },
                ],
            },
        ],
        highlights: [],
    },
];
