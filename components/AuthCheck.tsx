"use client";

import { setCurrentUser } from "@/redux/features/currentUser/currentUserSlice";
import { useAppDispatch } from "@/redux/hook";
import { useEffect } from "react";

export default function AuthCheck() {

    const dispatch = useAppDispatch();

    useEffect(() => {
        async function checkUser() {
            try {
                const response = await fetch("/api/auth/profile", {
                    credentials: "include",
                    cache: "no-store",
                });

                if (response.status === 401 || response.status === 404) {
                    console.log("User is not logged in");
                    return;
                }

                if (!response.ok) {
                    throw new Error("Failed to check login status");
                }

                const result = await response.json();

                dispatch(setCurrentUser(result));

                console.log("Logged-in user:", result.data);
            } catch (error) {
                console.error("Auth check error:", error);
            }
        }

        checkUser();
    }, []);

    return null;
}