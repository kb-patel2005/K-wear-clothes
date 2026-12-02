import { NextRequest, NextResponse } from "next/server";
import Product from "@/models/Product";
import connectDB from "@/lib/mongodb";

export async function GET(request: NextRequest) {
    try {
        await connectDB();

        const category = request.nextUrl.searchParams.get("category");

        if (!category) {
            return NextResponse.json(
                { success: false, message: "Category is required" },
                { status: 400 }
            );
        }

        const products = await Product.find({ category })
            .select("id title rating category originalPrice discountPrice images")
            .sort({ createdAt: -1 })
            .lean();

        return NextResponse.json({
            success: true,
            count: products.length,
            data: products,
        });

    } catch (error) {
        console.error("Fetch products error:", error);

        return NextResponse.json(
            { success: false, message: "Failed to fetch products" },
            { status: 500 }
        );
    }
}