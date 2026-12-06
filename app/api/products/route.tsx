import { NextRequest, NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";


export async function GET(request: NextRequest) {
    try {
        await connectDB();

        const { searchParams } = new URL(request.url);

        // Pagination
        const page = Math.max(1, Number(searchParams.get("page")) || 1);
        const limit = Math.min(
            100,
            Math.max(1, Number(searchParams.get("limit")) || 8)
        );

        const skip = (page - 1) * limit;

        // Filters
        const category = searchParams.get("category");
        const sortBy = searchParams.get("sort") || "Featured";

        const filter: Record<string, unknown> = {};

        if (category && category !== "All categories") {
            filter.category = category;
        }

        // Sorting
        const sortOptions: Record<string, Record<string, 1 | -1>> = {
            "Featured": { createdAt: -1, _id: -1 },
            "Price: Low to High": { discountPrice: 1, _id: 1 },
            "Price: High to Low": { discountPrice: -1, _id: 1 },
            "Name: A to Z": { title: 1, _id: 1 }
        };

        const sort = sortOptions[sortBy] || sortOptions["Featured"];

        // Fetch products, total count and category counts
        const [products, totalProducts, categoryCounts] = await Promise.all([
            Product.find(filter)
                .select(
                    "_id id title rating shortDescription category discountPrice originalPrice images"
                )
                .sort(sort)
                .skip(skip)
                .limit(limit)
                .lean(),

            Product.countDocuments(filter),

            Product.aggregate([
                {
                    $group: {
                        _id: "$category",
                        count: { $sum: 1 }
                    }
                },{
                    $sort: { _id: 1 }
                }
            ])
        ]);

        const totalPages = Math.ceil(totalProducts / limit);

        return NextResponse.json({
            success: true,
            data: products,
            pagination: {
                currentPage: page,
                limit,
                totalProducts,
                totalPages,
                hasNextPage: page < totalPages,
                hasPreviousPage: page > 1
            },
            categoryCounts
        });

    } catch (error) {
        console.error("Fetch products error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Failed to fetch products"
            },
            { status: 500 }
        );
    }
}

// CREATE PRODUCT
export async function POST(request: NextRequest) {
    try {
        await connectDB();

        const body = await request.json();

        const product = await Product.create(body);

        return NextResponse.json(
            {
                success: true,
                message: "Product created successfully",
                data: product,
            },
            { status: 201 }
        );

    } catch (error) {
        return NextResponse.json(
            { success: false, message: "Failed to create product" },
            { status: 400 }
        );
    }
}