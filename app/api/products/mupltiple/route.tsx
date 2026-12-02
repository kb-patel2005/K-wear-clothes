import { connection, NextResponse } from "next/server";
import mongoose from "mongoose";
import User from "@/models/User";
import Product from "@/models/Product";
import { getAuthenticatedUser } from "@/lib/auth";
import connectDB from "@/lib/mongodb";

interface CartItem {
    productId: string;
    quantity: number;
    variant: Record<string, string>;
    imageIdx: number;
}

export async function GET() {
    try {

        await connection();
        const userId = await getAuthenticatedUser();

        if (!userId || !mongoose.isValidObjectId(userId)) {
            return NextResponse.json(
                { success: false, message: "Unauthorized" },
                { status: 401 }
            );
        }

        await connectDB();

        // 1. Fetch only the user's cart
        const user = await User.findById(userId)
            .select("cart")
            .lean();

        if (!user) {
            return NextResponse.json(
                { success: false, message: "User not found" },
                { status: 404 }
            );
        }

        const cart = user.cart ?? [];

        if (cart.length === 0) {
            return NextResponse.json({
                success: true,
                cartArray: [],
            });
        }

        // 2. Fetch all products in one query
        const productIds = cart.map((item: CartItem) => item.productId);

        const products = await Product.find({
            _id: { $in: productIds },
        })
            .select("title shortDescription images")
            .lean();

        // 3. Create a lookup map
        const productMap = new Map(
            products.map((product) => [
                product._id.toString(),
                product,
            ])
        );

        // 4. Combine cart items with product details
        const cartArray = cart.flatMap((item: CartItem) => {
            const product = productMap.get(
                item.productId.toString()
            );

            if (!product) return [];

            return [{
                productId: product._id.toString(),
                title: product.title,
                shortDescription: product.shortDescription,
                variant: item.variant ?? {},
                quantity: item.quantity,
                imageUrl: product.images?.[item.imageIdx ?? 0] ?? null,
            }];
        });

        return NextResponse.json({
            success: true,
            cartArray,
        });

    } catch (error) {
        console.error("Fetch cart error:", error);

        return NextResponse.json(
            { success: false, message: "Failed to fetch cart" },
            { status: 500 }
        );
    }
}