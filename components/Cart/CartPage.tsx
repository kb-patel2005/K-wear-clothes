"use client";

import { useEffect, useState } from "react";

type CartItem = {
  productId: string;
  variant: Record<string, string>;
  title: string;
  shortDescription: string;
  quantity: number;
  imageUrl: string;
  price: number;
};

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[] | null>();

  const updateQuantity = (id: CartItem["productId"], change: number) => {
    setCart((previous: any) =>
      previous.map((item: CartItem) =>
        item.productId === id
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item
      )
    );
  };

  useEffect(() => {
    const fetchcart = async () => {
      try {
        const res = await fetch("/api/cart", {
          cache: "no-store",
        });
        const data = await res.json();
        setCart(data.cartArray);

        if (!res.ok)
          throw new Error(data.message || "Failed to fetch cart");

        return data.cartArray;
      } catch (error) {
        console.error("Cart fetch error:", error);
        return [];
      }
    }
    fetchcart()
  }, [])

  const totalAmount = cart?.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  ) ?? 0;

  const money = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

  return (
    <div className="mx-auto w-full max-w-7xl py-8">
      <h1 className=" text-3xl font-bold text-[#D4AF37]">
        Your Choose product
      </h1>
      <p>here, contain all this product which are add to cart from product.</p>

      <div className="grid grid-cols-1 mt-4 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
        {/* Cart items */}
        <section className="space-y-5">
          {cart?.map((item: CartItem) => (
            <article
              key={item.productId}
              className="flex flex-col gap-5 rounded-2xl border border-amber-400 bg-white p-3 shadow-sm sm:flex-row"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                className="h-40 w-full rounded-xl object-cover sm:w-44 sm:shrink-0"
              />

              <div className="min-w-0 flex-1">
                <h2 className="text-xl font-bold text-[#D4AF37]">
                  {item.title}
                </h2>
{/* 
                <p className="text-sm leading-7 text-stone-500">
                  {item.shortDescription}
                </p> */}

                <div className="flex gap-2 my-1">

                  {Object.entries(item.variant)
                    .map(([key, value]) => <div className="py-1 pr-2 rounded-lg"><span className="font-bold text-[#CE8946]">{key}:</span>{" "}<span className="font-bold">{value}</span></div>)}

                </div>

                <p className="text-lg font-semibold text-[#CE8946]">
                  <span className="text-[#D4AF37]">Price: </span>
                  {item.price}
                </p>


                <div className="mt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#CE8946] pt-2">
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-[#CE8946]">
                      Qty:
                    </span>

                    <div className="flex h-10 overflow-hidden rounded-full border border-[#D4AF37]">
                      <button
                        type="button"
                        aria-label={`Decrease ${item.title} quantity`}
                        disabled={item.quantity <= 1}
                        onClick={() => updateQuantity(item.productId, -1)}
                        className="w-10 bg-[#D4AF37] text-xl font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        −
                      </button>

                      <span className="flex min-w-10 items-center justify-center bg-white px-2 font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        type="button"
                        aria-label={`Increase ${item.title} quantity`}
                        onClick={() => updateQuantity(item.productId, 1)}
                        className="w-10 bg-[#D4AF37] text-xl font-bold text-white"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <p className="text-lg font-semibold">
                    <span className="text-[#CE8946]">Amount: </span>
                    {item.price * item.quantity}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </section>

        {/* Bill summary */}
        <aside className="rounded-2xl border border-amber-400 bg-white p-6 shadow-sm lg:sticky lg:top-6">
          <h2 className="mb-6 text-2xl font-bold text-[#D4AF37]">
            Your Bill Amount
          </h2>

          <div className="space-y-4">
            <div className="flex justify-between gap-4">
              <span className="font-semibold">Bill Amount:</span>
              <span>{totalAmount}</span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="font-semibold">Taxes (3%):</span>
              <span>{totalAmount * 0.03}</span>
            </div>

            <div className="flex justify-between gap-4 border-t border-amber-400 pt-4 text-xl font-bold">
              <span className="text-[#D4AF37]">Total Amount:</span>
              <span>{totalAmount + (totalAmount * 0.03)}</span>
            </div>
          </div>

          <button
            type="button"
            className="mt-6 w-full rounded-xl bg-[#D4AF37] px-4 py-3 text-lg font-semibold text-white transition hover:bg-[#D4AF37]/80"
          >
            Pay Bill
          </button>
        </aside>
      </div>
    </div>
  );
}
