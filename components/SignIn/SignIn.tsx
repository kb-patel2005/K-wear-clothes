"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useAppDispatch } from "@/redux/hook";
import { setCurrentUser } from "@/redux/features/currentUser/currentUserSlice";

export default function AuthForm() {
    const searchParams = useSearchParams();
    const dispatch = useAppDispatch();
    const isRegister = searchParams.get("register") === "true";

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        phone: "",
        city: "",
        state: "",
        country: "",
        addressLine: "",
        postalCode: ""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            const response = await fetch(`/api/auth/${isRegister ? "register" : "login"}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: isRegister ? JSON.stringify(formData) : JSON.stringify({ email: formData.email, password: formData.password })

            });

            const result = await response.json();

            dispatch(setCurrentUser(result.data));

            if (!response.ok) {
                throw new Error(result.message || "Something went wrong");
            }

            console.log("Success:", result);
        } catch (error) {
            console.error("Submit error:", error);
        }
    };

    const inputClass =
        "w-full min-w-0 rounded-lg border border-stone-300 bg-white px-3 py-3 text-sm text-stone-800 outline-none transition-all placeholder:text-stone-300 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20";

    const labelClass =
        "mb-[2px] block text-sm font-medium text-[#D4AF37]";

    return (
        <section className="w-full px-5">
            <div className="relative isolate mx-auto w-full my-5 max-w-[500px] overflow-hidden rounded-[30px] border border-amber-400 p-5 shadow-sm sm:p-7">

                {/* Background Effects */}
                <div className="absolute -right-10 -top-30 -z-10 h-64 w-64 rounded-full bg-[#D4AF37]/30 blur-3xl" />
                <div className="absolute -bottom-40 -left-20 -z-10 h-64 w-64 rounded-full bg-[#D4AF37]/30 blur-3xl" />

                {/* Header */}
                <div className="mb-7 flex flex-col items-center text-center">

                    <svg
                        width="86"
                        height="78"
                        viewBox="0 0 86 78"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M39.5 45C49.9759 45 60.023 48.4765 67.4307 54.665C74.8383 60.8537 79 69.2479 79 78H0C0 69.2479 4.16165 60.8537 11.5693 54.665C18.977 48.4765 29.0241 45 39.5 45ZM39.5 0C50.8218 0 60 9.17816 60 20.5C60 31.8218 50.8218 41 39.5 41C28.1782 41 19 31.8218 19 20.5C19 9.17816 28.1782 0 39.5 0Z"
                            fill="#CE8946"
                        />
                        {isRegister && (
                            <>
                                <line x1="76.5" y1="28" x2="76.5" y2="47" strokeWidth="5" stroke="#BDB76B" />
                                <line x1="67" y1="37.5" x2="86" y2="37.5" strokeWidth="5" stroke="#BDB76B" />
                            </>
                        )}
                    </svg>

                    <h1 className="font-['Roboto_Condensed'] mt-2.5 text-3xl font-bold text-[#D4AF37] sm:text-4xl">
                        {isRegister ? "Sign Up here" : "Welcome Back!"}
                    </h1>

                    <p className="mt-1 text-xs font-medium text-stone-500 sm:text-sm">
                        {isRegister
                            ? "Create your secure account with K-Wear & join with us"
                            : "Sign in to your secure K-Wear account"}
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="flex flex-col gap-6" autoComplete="off">

                    {/* Name Fields - Only Signup */}
                    {isRegister && (
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

                            <div className="relative min-w-0">
                                <label htmlFor="firstName" className={`${labelClass} absolute   -top-1.5 left-1.5 bg-white px-1 leading-2`}>
                                    First Name
                                </label>

                                <input
                                    id="firstName"
                                    type="text"
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    placeholder="John"
                                    className={inputClass}
                                    required
                                />
                            </div>

                            <div className="relative min-w-0">
                                <label htmlFor="lastName" className={`${labelClass} absolute   -top-1.5 left-1.5 bg-white px-1 leading-2`}>
                                    Last Name
                                </label>

                                <input
                                    id="lastName"
                                    type="text"
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    placeholder="Doe"
                                    className={inputClass}
                                    required
                                />
                            </div>

                        </div>
                    )}

                    {/* Email */}
                    <div className="relative">
                        <label htmlFor="email" className={`${labelClass} absolute  -top-1.5 left-1.5 bg-white px-1 leading-2`}>
                            Email
                        </label>

                        <input
                            id="email"
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="abc@gmail.com"
                            className={inputClass}
                            required
                        />
                    </div>

                    {/* Password */}
                    <div className="relative">
                        <label htmlFor="password" className={`${labelClass} absolute  -top-1.5 left-1.5 bg-white px-1 leading-2`}>
                            Password
                        </label>

                        <input
                            id="password"
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Enter your password"
                            className={inputClass}
                            minLength={isRegister ? 8 : undefined}
                            required
                        />
                    </div>

                    {/* Phone - Only Signup */}
                    {isRegister && (
                        <>
                            <div className="relative">
                                <label htmlFor="phone" className={`${labelClass} absolute   -top-1.5 left-1.5 bg-white px-1 leading-2`}>
                                    Phone no.
                                </label>

                                <input
                                    id="phone"
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="+91 1234567890"
                                    className={inputClass}
                                    required
                                />
                            </div>
                            <div className="relative">
                                <label htmlFor="Address" className={`${labelClass} absolute   -top-1.5 left-1.5 bg-white px-1 leading-2`}>
                                    Address
                                </label>

                                <input
                                    id="Address"
                                    type="text"
                                    name="addressLine"
                                    value={formData.addressLine}
                                    onChange={handleChange}
                                    placeholder="24 Redchurch Street, E2 7DP"
                                    className={inputClass}
                                    required
                                />
                            </div>
                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

                                <div className="relative min-w-0">
                                    <label htmlFor="city" className={`${labelClass} absolute   -top-1.5 left-1.5 bg-white px-1 leading-2`}>
                                        City
                                    </label>

                                    <input
                                        id="city"
                                        type="text"
                                        name="city"
                                        value={formData.city}
                                        onChange={handleChange}
                                        placeholder="Ahmedabad"
                                        className={inputClass}
                                        required
                                    />
                                </div>

                                <div className="relative min-w-0">
                                    <label htmlFor="State" className={`${labelClass} absolute   -top-1.5 left-1.5 bg-white px-1 leading-2`}>
                                        State
                                    </label>

                                    <input
                                        id="State"
                                        type="text"
                                        name="state"
                                        value={formData.state}
                                        onChange={handleChange}
                                        placeholder="Gujrat"
                                        className={inputClass}
                                        required
                                    />
                                </div>


                            </div>
                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">


                                <div className="relative min-w-0">
                                    <label htmlFor="country" className={`${labelClass} absolute   -top-1.5 left-1.5 bg-white px-1 leading-2`}>
                                        Country
                                    </label>

                                    <input
                                        id="country"
                                        type="text"
                                        name="country"
                                        value={formData.country}
                                        onChange={handleChange}
                                        placeholder="India"
                                        className={inputClass}
                                        required
                                    />
                                </div>

                                <div className="relative min-w-0">
                                    <label htmlFor="pincode" className={`${labelClass} absolute   -top-1.5 left-1.5 bg-white px-1 leading-2`}>
                                        Postal code
                                    </label>

                                    <input
                                        id="pincode"
                                        type="number"
                                        name="postalCode"
                                        value={formData.postalCode}
                                        onChange={handleChange}
                                        placeholder="323201"
                                        className={inputClass}
                                        required
                                    />
                                </div>

                            </div>
                        </>
                    )}

                    {/* Forgot Password - Only Login */}
                    {!isRegister && (
                        <div className="-mt-3 flex justify-end">
                            <Link
                                href="/forgot-password"
                                className="text-sm font-medium text-[#CE8946] hover:text-[#D4AF37]"
                            >
                                Forgot Password?
                            </Link>
                        </div>
                    )}

                    {/* Submit */}
                    <button
                        type="submit"
                        className="w-full rounded-lg bg-[#D4AF37] px-4 py-3 text-base font-medium text-white transition-all duration-300 hover:bg-[#BDB76B] active:scale-[0.98]"
                    >
                        {isRegister ? "Register with K-Wear" : "Login with K-Wear"}
                    </button>

                </form>

                {/* Switch Auth */}
                <div className="mt-7 text-center font-['Roboto_Condensed'] text-sm font-medium sm:text-base">

                    {isRegister ? (
                        <>
                            <span className="text-stone-400">
                                Already have an account?
                            </span>{" "}

                            <Link
                                href="/signin"
                                className="text-orange-400 hover:text-amber-500 font-bold"
                            >
                                Sign in with K-Wear
                            </Link>
                        </>
                    ) : (
                        <>
                            <span className="text-stone-400">
                                Don&apos;t have an account?
                            </span>{" "}

                            <Link
                                href="/signin?register=true"

                                className="text-orange-400 hover:text-amber-500 font-bold"
                            >
                                Sign up with K-Wear
                            </Link>
                        </>
                    )}

                </div>

            </div>
        </section>
    );
}
