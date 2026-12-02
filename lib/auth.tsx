import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const secret = process.env.JWT_SECRET;

const secretKey = new TextEncoder().encode(secret);

export async function createToken(userId: string) {
    return new SignJWT({ userId })
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime("7d")
        .sign(secretKey);
}

export async function getAuthenticatedUser() {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get("auth-token")?.value;

        if (!token) return null;

        const { payload } = await jwtVerify(token, secretKey);

        if (typeof payload.userId !== "string") {
            return null;
        }

        return payload.userId;

    } catch {
        return null;
    }
}