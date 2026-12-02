import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import User from "@/models/User";
import { getAuthenticatedUser } from "@/lib/auth";
import connectDB from "@/lib/mongodb";

// GET USER PROFILE
export async function GET() {
    try {
        const userId = await getAuthenticatedUser();

        if (!userId) {
            return NextResponse.json(
                { success: false, message: "Unauthorized" },
                { status: 401 }
            );
        }

        await connectDB();

        if (!mongoose.isValidObjectId(userId)) {
            return NextResponse.json(
                { success: false, message: "Invalid user" },
                { status: 401 }
            );
        }

        const user = await User.findById(userId);

        if (!user) {
            return NextResponse.json(
                { success: false, message: "User not found" },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            data: {
                _id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                phone: user.phone,
                role: user.role,
                addressLine: user.addressLine,
                state: user.state,
                country: user.country,
                city: user.city,
                postalCode: user.postalCode
            },
        });

    } catch (error) {
        console.error("Profile fetch error:", error);

        return NextResponse.json(
            { success: false, message: "Failed to fetch profile" },
            { status: 500 }
        );
    }
}

// UPDATE USER PROFILE
export async function PATCH(request: NextRequest) {
    try {
        const userId = await getAuthenticatedUser();

        if (!userId) {
            return NextResponse.json(
                { success: false, message: "Unauthorized" },
                { status: 401 }
            );
        }

        await connectDB();

        if (!mongoose.isValidObjectId(userId)) {
            return NextResponse.json(
                { success: false, message: "Invalid user" },
                { status: 401 }
            );
        }

        const body = await request.json();

        // Only allow these profile fields to be updated
        const allowedFields = [
            "firstName",
            "lastName",
            "phone",
            "addressLine",
            "city",
            "state",
            "country",
            "postalCode"
        ] as const;

        const updates: Record<string, string> = {};

        for (const field of allowedFields) {
            if (body[field] !== undefined) {
                if (typeof body[field] !== "string") {
                    return NextResponse.json(
                        {
                            success: false,
                            message: `${field} must be a string`,
                        },
                        { status: 400 }
                    );
                }

                updates[field] = body[field].trim();
            }
        }

        if (Object.keys(updates).length === 0) {
            return NextResponse.json(
                {
                    success: false,
                    message: "No valid fields provided",
                },
                { status: 400 }
            );
        }

        const user = await User.findByIdAndUpdate(
            userId,
            { $set: updates },
            {
                new: true,
                runValidators: true,
            }
        );

        if (!user) {
            return NextResponse.json(
                { success: false, message: "User not found" },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            message: "Profile updated successfully",
            data: user,
        });

    } catch (error) {
        console.error("Profile update error:", error);

        return NextResponse.json(
            { success: false, message: "Failed to update profile" },
            { status: 500 }
        );
    }
}