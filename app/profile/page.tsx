"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/redux/hook";
import { setCurrentUser, User } from "@/redux/features/currentUser/currentUserSlice";

const emptyProfile: User = {
    _id: "",
    firstName: "",
    lastName: "",
    addressLine: "",
    city: "",
    state: "",
    country: "India",
    postalCode: "",
    email: "",
    phone: "",
    role: "user"
};

const fields: { key: keyof User; label: string }[] = [
    { key: "firstName", label: "First name" },
    { key: "lastName", label: "Last name" },
    { key: "addressLine", label: "Address" },
    { key: "city", label: "City" },
    { key: "postalCode", label: "Postal code" },
    { key: "state", label: "State" },
    { key: "country", label: "Country" },
];

const menu = [
    {
        icon: (
            <svg
                width="25"
                height="25"
                viewBox="0 0 86 78"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M39.5 45C49.9759 45 60.023 48.4765 67.4307 54.665C74.8383 60.8537 79 69.2479 79 78H0C0 69.2479 4.16165 60.8537 11.5693 54.665C18.977 48.4765 29.0241 45 39.5 45ZM39.5 0C50.8218 0 60 9.17816 60 20.5C60 31.8218 50.8218 41 39.5 41C28.1782 41 19 31.8218 19 20.5C19 9.17816 28.1782 0 39.5 0Z"
                    fill="#CE8946"
                />
                <line x1="76.5" y1="28" x2="76.5" y2="47" strokeWidth="5" stroke="#BDB76B" />
                <line x1="67" y1="37.5" x2="86" y2="37.5" strokeWidth="5" stroke="#BDB76B" />
            </svg>
        ),
        label: "Profile",
        href: "/profile"
    },
    // {
    //     icon: (
    //         <svg width="25" height="25" viewBox="0 0 20 35" fill="none" xmlns="http://www.w3.org/2000/svg">
    //             <path d="M15.9025 23.7124C18.385 24.8499 20 26.6799 20 28.7499C20 32.1999 15.525 34.9999 10 34.9999C4.475 34.9999 0 32.1999 0 28.7499C0 26.6799 1.6125 24.8499 4.095 23.7124L4.7625 24.5974C5.8975 26.0799 6.9775 27.4974 7.9325 28.9049C8.16173 29.2421 8.46997 29.5181 8.83033 29.7089C9.1907 29.8997 9.59225 29.9994 10 29.9994C10.4077 29.9994 10.8093 29.8997 11.1697 29.7089C11.53 29.5181 11.8383 29.2421 12.0675 28.9049C13.0846 27.4404 14.1416 26.004 15.2375 24.5974L15.9025 23.7124Z" fill="#CE8946" />
    //             <path d="M10 0C16 0 20 3.93 20 9.8225C20 14.9675 15.425 20.115 11.6 25.2625C11.0509 25.997 10.5175 26.743 10 27.5C8.955 25.96 7.775 24.42 6.5975 22.8775C3.2725 18.5275 0 14.175 0 9.825C0 3.93 4 0 10 0ZM10 4.91C8.675 4.91 7.4025 5.43 6.465 6.35C6.00257 6.80262 5.63488 7.34276 5.38335 7.93895C5.13183 8.53514 5.00151 9.17543 5 9.8225C5 11.1225 5.525 12.3725 6.465 13.2925C7.4025 14.215 8.675 14.7325 10 14.7325C11.325 14.7325 12.5975 14.215 13.535 13.2925C13.9976 12.8407 14.3653 12.301 14.6163 11.7051C14.8672 11.1092 14.9966 10.4691 14.9965 9.8225C14.9966 9.17588 14.8672 8.53579 14.6163 7.93988C14.3653 7.34397 13.9976 6.80426 13.535 6.3525C12.5908 5.4276 11.3217 4.90971 10 4.91Z" fill="#CE8946" />
    //         </svg>
    //     ),
    //     label: "Booking Address",
    //     href: "/profile/address"
    // },
    {
        icon: (
            <svg width="25" height="25" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 1H4.33333L5 4.33333M5 4.33333H31L24.3333 17.6667H7.66667M5 4.33333L7.66667 17.6667M7.66667 17.6667L3.845 21.4883C2.795 22.5383 3.53833 24.3333 5.02333 24.3333H7.66667M7.66667 24.3333H24.3333M7.66667 24.3333C6.78261 24.3333 5.93476 24.6845 5.30964 25.3096C4.68452 25.9348 4.33333 26.7826 4.33333 27.6667C4.33333 28.5507 4.68452 29.3986 5.30964 30.0237C5.93476 30.6488 6.78261 31 7.66667 31C8.55072 31 9.39857 30.6488 10.0237 30.0237C10.6488 29.3986 11 28.5507 11 27.6667C11 26.7826 10.6488 25.9348 10.0237 25.3096C9.39857 24.6845 8.55072 24.3333 7.66667 24.3333ZM24.3333 24.3333C23.4493 24.3333 22.6014 24.6845 21.9763 25.3096C21.3512 25.9348 21 26.7826 21 27.6667C21 28.5507 21.3512 29.3986 21.9763 30.0237C22.6014 30.6488 23.4493 31 24.3333 31C25.2174 31 26.0652 30.6488 26.6904 30.0237C27.3155 29.3986 27.6667 28.5507 27.6667 27.6667C27.6667 26.7826 27.3155 25.9348 26.6904 25.3096C26.0652 24.6845 25.2174 24.3333 24.3333 24.3333Z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="#CE8946" />
            </svg>

        ),
        label: "Cart Items",
        href: "/cart"
    },
    // {
    //     icon: (
    //         <svg width="25" height="25" viewBox="0 0 35 31" fill="none" xmlns="http://www.w3.org/2000/svg">
    //             <path d="M18.0083 26.7483C16.9333 27.4983 16.25 27.9167 16.25 27.9167C16.25 27.9167 1.25 18.75 1.25 9.16667C1.25 4.75 4.75 1.25 9.16667 1.25C12.0833 1.25 14.75 2.91667 16.25 5.41667C17.75 2.91667 20.4167 1.25 23.3333 1.25C27.75 1.25 31.25 4.75 31.25 9.16667C31.25 11.1733 30.5917 13.1617 29.5533 15.0517" stroke-width="2.5" stroke-miterlimit="3.5" stroke-linecap="square" stroke="#CE8946" />
    //             <path d="M25.8335 17.9167L27.5485 21.3901L31.3818 21.9467L28.6068 24.6517L29.2618 28.4701L25.8335 26.6667L22.4052 28.4701L23.0602 24.6517L20.2852 21.9467L24.1185 21.3901L25.8335 17.9167Z" stroke-width="2.5" stroke-miterlimit="3.5" stroke-linecap="square" stroke="#CE8946" />
    //         </svg>

    //     ),
    //     label: "Wishlist",
    //     href: "/wishlist"
    // },
];

export default function ProfilePage() {
    const router = useRouter();

    const dispatch = useAppDispatch();

    const user: User | null = useAppSelector(
        (state) => state.currentUser.user
    );

    const [profile, setProfile] = useState<User | null>(user);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");

    // useEffect(() => {
    //     async function loadProfile() {
    //         try {
    //             const res = await fetch("/api/auth/profile", {
    //                 cache: "no-store",
    //             });

    //             if (res.status === 401) {
    //                 router.replace("/signin");
    //                 return;
    //             }

    //             if (!res.ok) throw new Error("Unable to load profile");

    //             const data = await res.json();
    //             setProfile({ ...emptyProfile, ...(data.user ?? data) });
    //             console.log(data + "something")
    //         } catch {
    //             setMessage("Unable to load your profile.");
    //         } finally {
    //             setLoading(false);
    //         }
    //     }

    //     loadProfile();
    // }, [router]);

    async function handleSave(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setSaving(true);
        setMessage("");

        try {
            const res = await fetch("/api/auth/profile", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(
                    Object.fromEntries(fields.map(({ key }) => [key, profile?.[key]]))
                ),
            });

            if (!res.ok) throw new Error("Save failed");
            dispatch(setCurrentUser(profile as User));
            setMessage("Profile updated successfully.");
        } catch {
            setMessage("Unable to save your profile. Please try again.");
        } finally {
            setSaving(false);
        }
    }

    async function handleLogout() {
        await fetch("/api/auth/logout", { method: "POST" });
        dispatch(setCurrentUser(null as unknown as User));
        router.replace("/signin");
        router.refresh();
    }

    // if (loading) {
    //     return <p className="p-8 text-stone-500">Loading profile...</p>;
    // }

    if (!profile) {
        return <p className="p-8 text-stone-500">Unable to load profile.</p>;
    }

    return (
        <main className="mx-auto max-w-7xl py-8">
            <div className="grid gap-8 lg:grid-cols-[240px_minmax(0,1fr)]">
                {/* Account navigation */}
                <aside>
                    <nav className="flex flex-col gap-2 lg:sticky lg:top-24">
                        <p className="mb-2 text-xs font-bold uppercase tracking-widest text-stone-500">
                            My account
                        </p>

                        {menu.map(({ label, icon, href }) => (
                            <Link
                                key={href}
                                href={href}
                                aria-current={href === "/profile" ? "page" : undefined}
                                className={` flex items-center gap-2  px-4 py-3 font-medium transition ${href === "/profile"
                                    ? "bg-[#FDFBD4] text-[#242424] border-l-3 border-[#CE8946] "
                                    : "text-stone-700 hover:bg-[#F5F2E9]"
                                    }`}
                            >
                                {icon}{" "}{label}
                            </Link>
                        ))}

                        <button
                            type="button"
                            onClick={handleLogout}
                            className="mt-3 rounded-xl flex items-center gap-2 px-4 py-3 text-left font-medium bg-[#FFD2D3] text-red-600 hover:bg-red-50"
                        >
                            <svg width="25" height="22" viewBox="0 0 32 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M24.3333 7.66667L31 14.3333L24.3333 21M31 14.3333H7.66667M17.6667 21V22.6667C17.6667 23.9928 17.1399 25.2645 16.2022 26.2022C15.2645 27.1399 13.9927 27.6667 12.6667 27.6667H6C4.67392 27.6667 3.40215 27.1399 2.46447 26.2022C1.52678 25.2645 1 23.9928 1 22.6667V6C1 4.67392 1.52678 3.40215 2.46447 2.46447C3.40215 1.52678 4.67392 1 6 1H12.6667C13.9927 1 15.2645 1.52678 16.2022 2.46447C17.1399 3.40215 17.6667 4.67392 17.6667 6V7.66667" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="#FF383C" />
                            </svg>
                            Logout
                        </button>
                    </nav>
                </aside>

                {/* Profile content */}
                <section className="min-w-0 space-y-6">
                    <header>
                        <h1 className="text-3xl font-bold text-[#242424] sm:text-4xl">
                            Manage your profile
                        </h1>
                        <p className="mt-2 text-stone-600">
                            Manage your personal information and delivery details.
                        </p>
                    </header>

                    <form
                        onSubmit={handleSave}
                        className="rounded-2xl border border-[#D4AF37]/40 bg-[#FAF8F0] p-5 sm:p-8"
                    >
                        <h2 className="border-b border-[#D4AF37]/30 pb-4 text-xl font-bold">
                            Personal details
                        </h2>

                        <div className="mt-6 grid gap-5 sm:grid-cols-2">
                            {fields.map(({ key, label }) => (
                                <div
                                    key={key}
                                    className={key === "addressLine" ? "sm:col-span-2" : ""}
                                >
                                    <label
                                        htmlFor={key}
                                        className="mb-2 block text-sm font-semibold text-stone-700"
                                    >
                                        {label}
                                    </label>
                                    {profile && (
                                        <input
                                            id={key}
                                            name={key}
                                            value={profile[key]}
                                            onChange={(e) =>
                                                setProfile((prev) => {
                                                    if (!prev) return prev;
                                                    return {
                                                        ...prev,
                                                        [key]: e.target.value,
                                                    };
                                                })
                                            }
                                            className="w-full rounded-lg border border-stone-300 bg-white px-4 py-3 outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/30"
                                        />)}
                                </div>
                            ))}
                        </div>

                        <button
                            type="submit"
                            disabled={saving}
                            className="mt-6 rounded-lg bg-[#D4AF37] px-6 py-3 font-bold text-[#242424] hover:opacity-90 disabled:opacity-50"
                        >
                            {saving ? "Saving..." : "Save changes"}
                        </button>
                    </form>

                    <div className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-8">
                        <h2 className="text-xl font-bold">Account details</h2>

                        <dl className="mt-5 flex flex-wrap gap-5 justify-between">
                            <div>
                                <dt className="text-sm text-stone-500">User id</dt>
                                <dd className="mt-1 break-all font-medium">
                                    {profile?._id || "Not provided"}
                                </dd>
                            </div>
                            <div>
                                <dt className="text-sm text-stone-500">Email</dt>
                                <dd className="mt-1 break-all font-medium">
                                    {profile?.email || "Not provided"}
                                </dd>
                            </div>
                            <div>
                                <dt className="text-sm text-stone-500">Phone</dt>
                                <dd className="mt-1 font-medium">
                                    {profile?.phone || "Not provided"}
                                </dd>
                            </div>
                        </dl>
                    </div>

                    {message && (
                        <p role="status" className="text-sm text-stone-700">
                            {message}
                        </p>
                    )}
                </section>
            </div>
        </main>
    );
}