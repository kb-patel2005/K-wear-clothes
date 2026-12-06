'use client'

import Link from 'next/link'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from "@/redux/hook";
import { setCurrentUser, User } from '@/redux/features/currentUser/currentUserSlice';
import {
    Menu,
    X,
    Search,
    ShoppingCart,
    UserRound,
    ChevronRight,
    LogOut,
} from "lucide-react";
import { useRouter } from 'next/navigation';

const navitems = ["Shirt", "T-shirt", "Pants", "Shoes", "Sunglasses", "Watch", "Purse" ];

const navitems2 = [
    { "name": "Home", "href": "/" },
    { "name": "Products", "href": "/products" },
    { "name": "About", "href": "/about" },
    { "name": "Contact", "href": "/contact" }
]

export default function Navbar() {

    const [open, setOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    const user = useAppSelector(
        (state) => state.currentUser.user
    );

    const dispatch = useAppDispatch();

    const router = useRouter();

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

                dispatch(setCurrentUser(result.data));

                console.log("Logged-in user:", result.data);
            } catch (error) {
                console.error("Auth check error:", error);
            }
        }

        checkUser();
    }, []);

    return (
        // <nav className="bg-white pt-4">
        //     <div className="container mx-auto max-w-7xl flex items-center justify-between pb-4">
        //         <Image
        //             src="/k-wearlogo.png"
        //             alt="K-wear"
        //             width={85}
        //             height={30}
        //             className="object-contain"
        //         />

        //         <div className="flex items-center space-x-4">
        //             <div className="space-x-4 items-end-safe">
        //                 {navitems2.map((item) => (
        //                     <Link href={item.href} className="text-[#BDB76B] font-semibold hover:text-[#D4AF37]" key={item.name}>
        //                         {item.name}
        //                     </Link>
        //                 ))}
        //             </div>
        //         </div>
        //         <div className='flex gap-4 items-center'>
        //             <input type="text" placeholder="Search..." className="px-3 py-2 rounded-3xl border-[1px] border-[#D4AF37] bg-white" />
        //             <Link href={"/signin?register=true"}>
        //                 <svg width="26" height="27" viewBox="0 0 26 27" fill="none" xmlns="http://www.w3.org/2000/svg">
        //                     <path d="M5.87097 6.75844C5.87097 4.96599 6.62206 3.24696 7.95901 1.9795C9.29597 0.712048 11.1093 0 13 0C14.8907 0 16.704 0.712048 18.041 1.9795C19.3779 3.24696 20.129 4.96599 20.129 6.75844C20.129 8.55089 19.3779 10.2699 18.041 11.5374C16.704 12.8048 14.8907 13.5169 13 13.5169C11.1093 13.5169 9.29597 12.8048 7.95901 11.5374C6.62206 10.2699 5.87097 8.55089 5.87097 6.75844ZM13 2.38533C11.7766 2.38533 10.6033 2.84607 9.73818 3.66619C8.8731 4.4863 8.3871 5.59862 8.3871 6.75844C8.3871 7.91826 8.8731 9.03058 9.73818 9.8507C10.6033 10.6708 11.7766 11.1316 13 11.1316C14.2234 11.1316 15.3967 10.6708 16.2618 9.8507C17.1269 9.03058 17.6129 7.91826 17.6129 6.75844C17.6129 5.59862 17.1269 4.4863 16.2618 3.66619C15.3967 2.84607 14.2234 2.38533 13 2.38533ZM0 21.8655C0 20.284 0.662729 18.7672 1.84239 17.6488C3.02206 16.5305 4.62203 15.9022 6.29032 15.9022H6.86065C7.17376 15.9033 7.47794 15.9489 7.77316 16.039L9.22581 16.489C11.6782 17.248 14.3218 17.248 16.7742 16.489L18.2268 16.039C18.5204 15.9483 18.829 15.9022 19.1377 15.9022H19.7097C21.378 15.9022 22.9779 16.5305 24.1576 17.6488C25.3373 18.7672 26 20.284 26 21.8655V23.7547C26 24.9538 25.0841 25.9747 23.8361 26.1671C16.6595 27.2776 9.34047 27.2776 2.16387 26.1671C1.56031 26.073 1.01156 25.7788 0.615313 25.3371C0.219064 24.8953 0.00102184 24.3346 0 23.7547V21.8655ZM6.29032 18.2875C5.28934 18.2875 4.32936 18.6645 3.62156 19.3355C2.91377 20.0065 2.51613 20.9166 2.51613 21.8655V23.7547C2.51613 23.7834 2.53794 23.8088 2.56813 23.8136C9.47742 24.8822 16.5243 24.8822 23.4319 23.8136C23.4461 23.8105 23.4589 23.803 23.4683 23.7924C23.4777 23.7818 23.4831 23.7686 23.4839 23.7547V21.8655C23.4839 20.9166 23.0862 20.0065 22.3784 19.3355C21.6706 18.6645 20.7107 18.2875 19.7097 18.2875H19.1394C19.0945 18.2883 19.0499 18.2947 19.0068 18.3066L17.5559 18.7567C14.5955 19.6731 11.4045 19.6731 8.44413 18.7567L6.99148 18.3066C6.94949 18.295 6.90607 18.2886 6.86232 18.2875H6.29032Z" fillRule="evenodd" clipRule="evenodd" fill="#D4AF37" />
        //                 </svg>
        //             </Link>
        //             <Link href={"/cart"}>
        //                 <svg width="27" height="27" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg">
        //                     <path d="M25.9346 19.1413H8.01182L8.91171 17.103L23.8639 17.0729C24.3695 17.0729 24.8029 16.6713 24.8932 16.1157L26.9639 3.22648C27.0181 2.88843 26.9368 2.54035 26.7382 2.27594C26.64 2.14581 26.5175 2.04099 26.3793 1.96874C26.241 1.8965 26.0903 1.85856 25.9376 1.85757L6.91629 1.78728L6.75376 0.937151C6.65143 0.394942 6.21202 0 5.71241 0H1.06242C0.780651 0 0.51042 0.124477 0.311177 0.346047C0.111934 0.567618 0 0.868132 0 1.18148C0 1.49483 0.111934 1.79534 0.311177 2.01691C0.51042 2.23848 0.780651 2.36296 1.06242 2.36296H4.85163L5.56192 6.11826L7.31056 15.5333L5.0593 19.6199C4.94239 19.7954 4.87197 20.0038 4.85602 20.2214C4.84006 20.4391 4.8792 20.6574 4.96901 20.8516C5.14959 21.2499 5.51377 21.5009 5.91707 21.5009H7.80716C7.40421 22.0961 7.18657 22.821 7.18716 23.566C7.18716 25.4604 8.57162 27 10.2751 27C11.9786 27 13.3631 25.4604 13.3631 23.566C13.3631 22.8196 13.1403 22.0933 12.7431 21.5009H17.5917C17.1887 22.0961 16.9711 22.821 16.9717 23.566C16.9717 25.4604 18.3561 27 20.0596 27C21.7631 27 23.1476 25.4604 23.1476 23.566C23.1476 22.8196 22.9249 22.0933 22.5276 21.5009H25.9376C26.5215 21.5009 27 20.9721 27 20.3194C26.9983 20.0064 26.8852 19.7069 26.6856 19.4862C26.486 19.2655 26.2161 19.1415 25.9346 19.1413ZM7.35871 4.11677L24.6886 4.18036L22.9911 14.7501L9.37822 14.7769L7.35871 4.11677ZM10.2751 24.6237C9.75142 24.6237 9.32404 24.1484 9.32404 23.566C9.32404 22.9836 9.75142 22.5084 10.2751 22.5084C10.7988 22.5084 11.2262 22.9836 11.2262 23.566C11.2262 23.8465 11.126 24.1155 10.9476 24.3139C10.7693 24.5122 10.5273 24.6237 10.2751 24.6237ZM20.0596 24.6237C19.5359 24.6237 19.1086 24.1484 19.1086 23.566C19.1086 22.9836 19.5359 22.5084 20.0596 22.5084C20.5833 22.5084 21.0107 22.9836 21.0107 23.566C21.0107 23.8465 20.9105 24.1155 20.7321 24.3139C20.5538 24.5122 20.3119 24.6237 20.0596 24.6237Z" fill="#D4AF37" />
        //                 </svg>
        //             </Link>
        //             <div className='relative'>
        //                 {user != null && (
        //                     <>
        //                         <div className='h-10 w-10 text-lg font-medium bg-[#D4AF37] text-white text-center align-middle pt-1.5 rounded-full cursor-pointer' onClick={() => setOpen(!open)}>
        //                             {user.firstName.charAt(0)}
        //                         </div>
        //                         {open && <div className="rounded-2xl border border-gray-200 bg-white p-3 shadow-lg absolute z-50 right-0 top-13">

        //                             {/* User information */}
        //                             <div className="flex items-center gap-3 rounded-xl  p-3">
        //                                 <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-xl font-bold bg-amber-100 text-amber-700">
        //                                     {user.firstName.charAt(0).toUpperCase()}
        //                                 </div>

        //                                 <div className="min-w-0">
        //                                     <h3 className="truncate text-lg font-semibold text-[#D4AF37]">
        //                                         {user.firstName}{` `}{user.lastName}
        //                                     </h3>
        //                                     <p className="truncate text-sm text-[#BDB76B]">
        //                                         {user.email}
        //                                     </p>
        //                                 </div>
        //                             </div>

        //                             <div className="my-3 border-t border-gray-100" />

        //                             {/* Profile */}
        //                             <Link
        //                                 href="/profile"
        //                                 onClick={() => setOpen(false)}
        //                                 className="flex items-center gap-3 rounded-lg px-3 py-2.5
        //                                 text-[#CE8946] transition-colors
        //                                 hover:bg-amber-50 hover:text-amber-700"
        //                             >
        //                                 <UserRound size={20} />
        //                                 <span className="flex-1 font-bold">Profile</span>
        //                                 <ChevronRight size={17} />
        //                             </Link>

        //                             {/* Logout */}
        //                             <button
        //                                 type="button"
        //                                 onClick={async () => {
        //                                     try {
        //                                         const res = await fetch("/api/auth/logout", {
        //                                             method: "POST",
        //                                         });

        //                                         if (res.ok) {
        //                                             dispatch(setCurrentUser(null as unknown as User));
        //                                             setOpen(false);

        //                                             router.push("/signin?register=true");
        //                                         }
        //                                     } catch (error) {
        //                                         console.error("Logout failed:", error);
        //                                     }

        //                                 }}
        //                                 className="flex w-full items-center gap-3 rounded-lg
        //                                 px-3 py-2.5 text-left text-red-600
        //                                 transition-colors hover:bg-red-50"
        //                             >
        //                                 <LogOut size={20} />
        //                                 <span className="font-bold">Logout</span>
        //                             </button>
        //                         </div>}
        //                     </>)}
        //             </div>
        //         </div>
        //     </div>
        //     <div className="border-y-[1px] py-2 border-[#D4AF37] items-end-safe mx-auto flex justify-center lg:justify-start">
        //         <div className="space-x-8 border-[#D4AF37] items-end-safe max-w-7xl mx-auto flex justify-center lg:justify-start">
        //             {navitems.map((item) => (
        //                 <Link href={`/category/${item}`} className="text-[#BDB76B] hover:text-[#D4AF37] font-semibold" key={item}>
        //                     {item}
        //                 </Link>
        //             ))}
        //         </div>
        //     </div>
        // </nav >
        <nav className="bg-white pt-3 px-5">
            {/* Main navbar */}
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 pb-3">

                {/* Logo */}
                <Link href="/" className="shrink-0">
                    <Image
                        src="/k-wearlogo.png"
                        alt="K-wear"
                        width={85}
                        height={30}
                        priority
                        className="h-auto w-[75px] sm:w-[85px] object-contain"
                    />
                </Link>

                {/* Desktop navigation */}
                <div className="hidden lg:flex items-center gap-5 xl:gap-7">
                    {navitems2.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="whitespace-nowrap font-semibold text-[#BDB76B] transition-colors hover:text-[#D4AF37]"
                        >
                            {item.name}
                        </Link>
                    ))}
                </div>

                {/* Right actions */}
                <div className="flex items-center gap-3 sm:gap-5">

                    {/* Desktop search */}
                    <div className="hidden md:flex items-center rounded-full border border-[#D4AF37] px-3">
                        <input
                            type="text"
                            placeholder="Search..."
                            className="w-28 lg:w-36 xl:w-44 bg-transparent py-2 outline-none"
                        />
                        <Search size={19} className="text-[#D4AF37]" />
                    </div>

                    {/* Mobile search icon (optional) */}
                    <Link
                        href="/search"
                        className="md:hidden text-[#D4AF37]"
                        aria-label="Search"
                    >
                        <Search size={23} />
                    </Link>

                    {/* Account */}
                    <Link
                        href="/signin?register=true"
                        className="text-[#D4AF37]"
                        aria-label="Account"
                    >
                        <UserRound size={25} />
                    </Link>

                    {/* Cart */}
                    <Link
                        href="/cart"
                        className="text-[#D4AF37]"
                        aria-label="Shopping cart"
                    >
                        <ShoppingCart size={26} />
                    </Link>
                    <div className='relative'>
                     {user != null && (
                            <>
                                <div className='h-10 w-10 text-lg font-medium bg-[#D4AF37] text-white text-center align-middle pt-1.5 rounded-full cursor-pointer' onClick={() => setOpen(!open)}>
                                    {user.firstName.charAt(0)}
                                </div>
                                {open && <div className="rounded-2xl border border-gray-200 bg-white p-3 shadow-lg absolute z-50 right-0 top-13">

                                    {/* User information */}
                                    <div className="flex items-center gap-3 rounded-xl  p-3">
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-xl font-bold bg-amber-100 text-amber-700">
                                            {user.firstName.charAt(0).toUpperCase()}
                                        </div>

                                        <div className="min-w-0">
                                            <h3 className="truncate text-lg font-semibold text-[#D4AF37]">
                                                {user.firstName}{` `}{user.lastName}
                                            </h3>
                                            <p className="truncate text-sm text-[#BDB76B]">
                                                {user.email}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="my-3 border-t border-gray-100" />

                                    {/* Profile */}
                                    <Link
                                        href="/profile"
                                        onClick={() => setOpen(false)}
                                        className="flex items-center gap-3 rounded-lg px-3 py-2.5
                                        text-[#CE8946] transition-colors
                                        hover:bg-amber-50 hover:text-amber-700"
                                    >
                                        <UserRound size={20} />
                                        <span className="flex-1 font-bold">Profile</span>
                                        <ChevronRight size={17} />
                                    </Link>

                                    {/* Logout */}
                                    <button
                                        type="button"
                                        onClick={async () => {
                                            try {
                                                const res = await fetch("/api/auth/logout", {
                                                    method: "POST",
                                                });

                                                if (res.ok) {
                                                    dispatch(setCurrentUser(null as unknown as User));
                                                    setOpen(false);

                                                    router.push("/signin?register=true");
                                                }
                                            } catch (error) {
                                                console.error("Logout failed:", error);
                                            }

                                        }}
                                        className="flex w-full items-center gap-3 rounded-lg
                                        px-3 py-2.5 text-left text-red-600
                                        transition-colors hover:bg-red-50"
                                    >
                                        <LogOut size={20} />
                                        <span className="font-bold">Logout</span>
                                    </button>
                                </div>}
                            </>)}
                    </div>


                    {/* Mobile menu toggle */}
                    <button
                        type="button"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="lg:hidden text-[#D4AF37]"
                        aria-label="Toggle navigation"
                        aria-expanded={mobileOpen}
                    >
                        {mobileOpen ? (
                            <X size={27} />
                        ) : (
                            <Menu size={27} />
                        )}
                    </button>
                </div>
            </div>

            {/* Desktop category navigation */}
            <div className="hidden lg:block border-y border-[#D4AF37]">
                <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-3 py-3">
                    {navitems.map((item) => (
                        <Link
                            key={item}
                            href={`/category/${item}`}
                            className="font-semibold text-[#BDB76B] transition-colors hover:text-[#D4AF37]"
                        >
                            {item}
                        </Link>
                    ))}
                </div>
            </div>

            {/* Mobile / Tablet menu */}
            {mobileOpen && (
                <div className="lg:hidden border-y border-[#D4AF37] bg-white px-5 py-4">

                    {/* Search */}
                    <div className="mb-4 flex items-center rounded-full border border-[#D4AF37] px-3 md:hidden">
                        <input
                            type="text"
                            placeholder="Search products..."
                            className="w-full bg-transparent py-2 outline-none"
                        />
                        <Search size={19} className="text-[#D4AF37]" />
                    </div>

                    {/* Main links */}
                    <div className="flex flex-col gap-3 border-b border-gray-100 pb-4">
                        {navitems2.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                onClick={() => setMobileOpen(false)}
                                className="font-semibold text-[#BDB76B] hover:text-[#D4AF37]"
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>

                    {/* Categories */}
                    <div className="pt-4">
                        <p className="mb-3 text-sm font-bold uppercase tracking-wider text-[#D4AF37]">
                            Categories
                        </p>

                        <div className="grid grid-cols-2 gap-3">
                            {navitems.map((item) => (
                                <Link
                                    key={item}
                                    href={`/category/${item}`}
                                    onClick={() => setMobileOpen(false)}
                                    className="rounded-lg bg-[#F5F2E9] px-3 py-2 text-sm font-semibold text-[#BDB76B] hover:text-[#D4AF37]"
                                >
                                    {item}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </nav>
    )
}
