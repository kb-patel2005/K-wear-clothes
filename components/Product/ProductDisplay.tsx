"use client";

import { useState, useEffect } from "react";
import { Star, Truck, RefreshCcw, ShieldCheck, Check, Minus, Plus, ShoppingBag } from "lucide-react";
import HightLight from "./HightLight";
import MoreAboutProduct from "./MoreAboutProduct";
import { useAppDispatch, useAppSelector } from "@/redux/hook";
import { ProductAttributeValue, setCurrentProduct } from "@/redux/features/currentProduct/currentProductSlice";


export default function ProductDetails({ id }: { id: string }) {

    const dispatch = useAppDispatch();
    const product = useAppSelector((state) => state.currentProduct.product);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [activeImage, setActiveImage] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [variant, setVariant] = useState<Record<string, string>>({});

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

    useEffect(() => {
        const controller = new AbortController();

        async function fetchProduct() {
            setLoading(true);
            setError(null);
            dispatch(setCurrentProduct(null));

            try {
                const response = await fetch(`${baseUrl}/api/products/${id}`, {
                    signal: controller.signal,
                    cache: "no-store",
                });

                const result = await response.json();

                if (!response.ok || !result.success) {
                    throw new Error(result.message || "Failed to fetch product");
                }

                if (controller.signal.aborted) return;

                const fetchedProduct = result.data;

                dispatch(setCurrentProduct(fetchedProduct));

                const firstVariant: Record<string, string> =
                    Object.fromEntries(
                        (fetchedProduct.attributes ?? [])
                            .filter(
                                (attribute: { values: { name: string }[] }) =>
                                    attribute.values.length > 0
                            )
                            .map(
                                (attribute: {
                                    title: string;
                                    values: { name: string }[];
                                }) => [
                                        attribute.title.toLowerCase(),
                                        attribute.values[0].name,
                                    ]
                            )
                    );

                setVariant(firstVariant);
                setActiveImage(0);
                setQuantity(1);
            } catch (error) {
                if (controller.signal.aborted) return;

                setError(
                    error instanceof Error
                        ? error.message
                        : "Something went wrong"
                );
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchProduct();

        return () => controller.abort();
    }, [id, dispatch]);

    if (loading) return <p>Loading product...</p>;
    if (error || !product) {
        return <p>{error || "Product not found."}</p>;
    }

    const discountPercentage = product.originalPrice > 0 ? Math.round(((product.originalPrice - product.discountPrice) / product.originalPrice) * 100) : 0;

    const handleAttributeChange = (
        attributeTitle: string,
        value: ProductAttributeValue
    ) => {
        const key = attributeTitle.toLowerCase();
        setVariant((prev) => ({ ...prev, [key]: value.name }));
        if (value.imageIndex != -1) {
            setActiveImage(value.imageIndex);
        }
    };

    const handleAddToCart = async () => {
        const cartItem = {
            pid: product._id,
            qty: quantity,
            variant,
            imageIdx: activeImage
        };

        await fetch(`${baseUrl}/api/cart`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(cartItem),
            cache: "no-store",
        });
    };

    return (
        <section className="w-full bg-white px-4 py-12 sm:px-8 lg:px-12 ">
            <p className="max-w-7xl mb-6 font-bold mx-auto">Home / product / T-shirt</p>
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">

                <div className="flex flex-col gap-4">

                    <div className="group relative overflow-hidden rounded-3xl bg-[#F5F5F5]">

                        <img
                            src={product.images[activeImage]}
                            alt={product.title}
                            className="aspect-[4/4.2] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />

                        <span className="absolute left-5 top-5 rounded-full bg-[#09273A] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white">
                            In Stock
                        </span>

                        <span className="absolute right-5 top-5 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#09273A] shadow-sm">
                            {discountPercentage}% OFF
                        </span>
                    </div>

                    <div className="grid grid-cols-4 gap-3">
                        {product.images.map((image, index) => (
                            <button
                                key={index}
                                type="button"
                                onClick={() => setActiveImage(index)}
                                className={`overflow-hidden rounded-2xl border-2 transition-all duration-300 ${activeImage === index
                                    ? "border-[#D4AF37] shadow-md"
                                    : "border-transparent hover:border-gray-300"
                                    }`}
                            >
                                <img
                                    src={image}
                                    alt={`${product.title}`}
                                    className="aspect-square w-full object-cover"
                                />
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col gap-6">

                    {/* Product Information */}
                    <div className="space-y-3">

                        {/* <div className="flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-green-500" />
                            <span className="text-xs font-bold uppercase tracking-[0.2em] text-green-600">
                                Available Now
                            </span>
                        </div> */}

                        <h1 className="text-3xl font-extrabold leading-tight text-[#09273A] sm:text-4xl lg:text-4xl">
                            {product.title}
                        </h1>

                        <p className="max-w-xl text-base leading-6 text-gray-500">
                            {product.shortDescription}
                        </p>

                        {/* Rating */}
                        <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[#D4AF37]">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <Star
                                        key={star}
                                        size={17}
                                        fill={
                                            product.rating >= star
                                                ? "currentColor"
                                                : "none"
                                        }
                                        strokeWidth={1.5}
                                    />
                                ))}
                            </div>

                            <span className="font-bold text-[#09273A]">
                                {product.rating}
                            </span>
                            <span className="text-sm text-gray-400">
                                Customer Rating
                            </span>
                        </div>
                    </div>

                    {/* Price */}
                    <div className="flex items-center gap-4">

                        <span className="text-4xl font-extrabold text-[#09273A]">
                            ₹{product.discountPrice}
                        </span>

                        <div className="flex flex-col gap-1">
                            <span className="text-lg text-gray-400 line-through">
                                ₹{product.originalPrice}
                            </span>

                            <span className="text-xs font-bold text-green-600">
                                You save ₹
                                {product.originalPrice -
                                    product.discountPrice}
                            </span>
                        </div>
                    </div>

                    {/* ================= DYNAMIC ATTRIBUTES ================= */}

                    <div className="flex flex-col gap-7">

                        {product.attributes.map((attribute) => (

                            <div
                                key={attribute.title}
                                className="space-y-2"
                            >

                                {/* Attribute Heading */}
                                <div className="flex items-center justify-between">

                                    <h3 className="text-lg font-bold text-[#09273A]">
                                        Select {attribute.title}
                                    </h3>

                                    <span className="text-sm font-medium text-gray-500">
                                        {variant[attribute.title]}
                                    </span>

                                </div>

                                {/* Attribute Values */}
                                <div className="flex flex-wrap items-center gap-3">

                                    {attribute.values.map((value: ProductAttributeValue) => {

                                        const isSelected = variant[attribute.title.toLowerCase()] === value.name;

                                        const isColor = attribute.title.toLowerCase() === "color";

                                        return (
                                            <button
                                                key={value.name}
                                                type="button"
                                                title={value.name}
                                                onClick={() => handleAttributeChange(attribute.title, value)}
                                                className={
                                                    isColor
                                                        ? `flex h-11 w-11 items-center justify-center rounded-full border-2 transition-all 
                                                        ${isSelected ? "border-[#09273A] scale-110" : "border-transparent hover:border-gray-300"}`
                                                        : `flex h-12 min-w-14 items-center justify-center rounded-xl border px-4 text-sm font-bold transition-all duration-300
                                                         ${isSelected ? "border-[#09273A] bg-[#09273A] text-white shadow-lg shadow-[#09273A]/20" : "border-gray-200 text-[#09273A] hover:border-[#09273A]"}`
                                                }
                                            >

                                                {isColor ? (
                                                    <span
                                                        className="flex h-8 w-8 items-center justify-center rounded-full"
                                                        style={{ backgroundColor: value.value }}
                                                    >
                                                        {isSelected && (
                                                            <Check
                                                                size={17}
                                                                className="text-white"
                                                            />
                                                        )}
                                                    </span>
                                                ) : (
                                                    value.name
                                                )}

                                            </button>
                                        );
                                    })}

                                </div>
                            </div>
                        ))}

                    </div>

                    {/* ================= QUANTITY & CART ================= */}

                    <div className="flex flex-col gap-4 sm:flex-row">

                        {/* Quantity */}
                        <div className="flex h-14 w-fit items-center rounded-full border border-gray-200">

                            <button
                                type="button"
                                onClick={() =>
                                    setQuantity((prev) =>
                                        Math.max(1, prev - 1)
                                    )
                                }
                                className="flex h-14 w-12 items-center justify-center text-[#09273A] hover:text-[#D4AF37]"
                            >
                                <Minus size={17} />
                            </button>

                            <span className="w-8 text-center font-bold text-[#09273A]">
                                {quantity}
                            </span>

                            <button
                                type="button"
                                onClick={() =>
                                    setQuantity((prev) => prev + 1)
                                }
                                className="flex h-14 w-12 items-center justify-center text-[#09273A] hover:text-[#D4AF37]"
                            >
                                <Plus size={17} />
                            </button>

                        </div>

                        {/* Add to Cart */}
                        <button
                            type="button"
                            onClick={handleAddToCart}
                            className="group flex h-14 flex-1 items-center justify-center gap-3 rounded-full bg-[#09273A] px-8 font-bold text-white transition-all duration-300 hover:bg-[#D4AF37] hover:text-[#09273A] hover:shadow-xl"
                        >
                            <ShoppingBag size={19} />
                            ADD TO CART
                        </button>

                    </div>

                    {/* ================= SERVICE BENEFITS ================= */}

                    <div className="grid grid-cols-2 gap-5 border-t border-gray-100 pt-6 sm:grid-cols-4">

                        {[
                            {
                                icon: Truck,
                                title: "Free Delivery",
                                desc: "On eligible orders",
                            },
                            {
                                icon: RefreshCcw,
                                title: "Easy Returns",
                                desc: "10 day exchange",
                            },
                            {
                                icon: ShoppingBag,
                                title: "Fast Delivery",
                                desc: "Quick dispatch",
                            },
                            {
                                icon: ShieldCheck,
                                title: "Secure Payment",
                                desc: "Safe checkout",
                            },
                        ].map((item) => (
                            <div
                                key={item.title}
                                className="flex flex-col items-center gap-2 text-center"
                            >
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D4AF37]/10 text-[#D4AF37] transition-all duration-300 hover:-translate-y-1 hover:bg-[#D4AF37]/20">
                                    <item.icon size={23} />
                                </div>

                                <h4 className="text-xs font-bold text-[#09273A]">
                                    {item.title}
                                </h4>

                                <p className="text-[11px] text-gray-400">
                                    {item.desc}
                                </p>
                            </div>
                        ))}

                    </div>



                </div>
            </div>

            {product.highlights.length > 0 && <HightLight highlights={product.highlights} />}
            {product.moreAbout && <MoreAboutProduct moreAbout={product.moreAbout} />}


        </section>
    );
}
