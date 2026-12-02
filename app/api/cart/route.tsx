import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import User from "@/models/User";
import Product from "@/models/Product";
import { getAuthenticatedUser } from "@/lib/auth";
import connectDB from "@/lib/mongodb";

interface CartItem {
    productId: string;
    quantity: number;
    variant: Record<string,string>;
    shortDescription: string;
    imageIdx: number;
}

export async function GET() {
    try {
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
        const productIds = cart.map((item:CartItem) => item.productId);

        const products = await Product.find({
            _id: { $in: productIds },
        })
            .select("title shortDescription discountPrice images")
            .lean();

        // 3. Create a lookup map
        const productMap = new Map(
            products.map((product) => [
                product._id.toString(),
                product,
            ])
        );

        // 4. Combine cart items with product details
        const cartArray = cart.flatMap((item:CartItem) => {
            const product = productMap.get(
                item.productId.toString()
            );

            if (!product) return [];

            return [{
                productId: product._id.toString(),
                title: product.title,
                shortDescription: product.shortDescription,
                variant: item.variant ?? {},
                price: product.discountPrice,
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

export async function PUT(request: NextRequest) {
    try {

        const userId = await getAuthenticatedUser();

        if (!userId || !mongoose.isValidObjectId(userId)) {
            return NextResponse.json(
                { success: false, message: "Unauthorized" },
                { status: 401 }
            );
        }

        const { pid, qty = 1, variant = {}, imageIdx } = await request.json();

        if (!mongoose.isValidObjectId(pid) || !Number.isInteger(qty) || qty < 1 || qty > 100) {
            return NextResponse.json({ success: false, message: "Invalid product or quantity" }, { status: 400 });
        }

        if (!variant || typeof variant !== "object" || Array.isArray(variant) ||
            Object.entries(variant).some(([key, value]) => !/^[a-zA-Z0-9_-]+$/.test(key) || typeof value !== "string")
        ) {
            return NextResponse.json({ success: false, message: "Invalid variant" }, { status: 400 });
        }

        await connectDB();

        const [user, product] = await Promise.all([
            User.findById(userId),
            Product.findById(pid),
        ]);

        const existingItem = user.cart.find((item: any) => {
            const savedVariant = Object.fromEntries(
                item.variant?.entries() ?? []
            );
            return (
                item.productId.toString() === product._id.toString() &&
                Object.keys(savedVariant).length === Object.keys(variant).length &&
                Object.entries(savedVariant).every(([key, value]) => variant[key] === value)
            );
        });

        if (existingItem) {
            if (existingItem.quantity + qty > 100) {
                return NextResponse.json(
                    { success: false, message: "Maximum quantity is 100" },
                    { status: 400 }
                );
            }
            existingItem.quantity += qty;
        } else {
            user.cart.push({
                productId: product._id,
                quantity: qty,
                variant: new Map(Object.entries(variant)),
                imageIdx
            });
        }

        await user.save();

        return NextResponse.json({
            success: true,
            message: "Product added to cart",
            cart: user.cart,
        });

    } catch (error) {
        console.error("Cart update error:", error);

        return NextResponse.json(
            { success: false, message: "Failed to update cart" },
            { status: 500 }
        );
    }
}