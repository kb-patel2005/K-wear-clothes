"use client";

import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

import { useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";

type Product = {
  _id: string;
  id: number;
  title: string;
  rating: number;
  shortDescription: string;
  category: string;
  discountPrice: number;
  originalPrice: number;
  images: string[];
};

type Pagination = {
  currentPage: number;
  totalPages: number;
  totalProducts: number;
  hasNextPage: boolean;
};

export type InitialProductsResponse = {
  success: boolean;
  data: Product[];
  pagination: Pagination;
  categoryCounts: { _id: string; count: number }[];
};


export default function ProductListing({ initialData }: { initialData?: InitialProductsResponse; }) {
  // const [products, setProducts] = useState<Product[]>([]);
  // const router = useRouter();
  // const [categoryCounts, setCategoryCounts] = useState(
  //   new Map<string, number>()
  // );
  // const [selectedCategory, setSelectedCategory] = useState("All categories");
  // const [sortBy, setSortBy] = useState("Featured");
  // const [pagination, setPagination] = useState<Pagination>({
  //   currentPage: 0,
  //   totalPages: 0,
  //   totalProducts: 0,
  //   hasNextPage: false
  // });
  // const [loading, setLoading] = useState(false);
  // const fetchProducts = useCallback(async ( page: number, append = false ) => {
  //   try {
  //     setLoading(true);

  //     const params = new URLSearchParams({
  //       page: String(page),
  //       limit: "8",
  //       category: selectedCategory,
  //       sort: sortBy
  //     });

  //     const response = await fetch(
  //       `https://k-wear-clothes.vercel.app/api/products?${params.toString()}`
  //     );

  //     const result = await response.json();

  //     if (!result.success) {
  //       throw new Error(result.message);
  //     }

  //     // Append products or replace products
  //     setProducts(prev =>
  //       append
  //         ? [...prev, ...result.data]
  //         : result.data
  //     );

  //     // Maintain category counts using Map
  //     const counts = new Map<string, number>();

  //     counts.set(
  //       "All categories",
  //       result.categoryCounts.reduce(
  //         (total: number, item: { count: number }) =>
  //           total + item.count,
  //         0
  //       )
  //     );

  //     result.categoryCounts.forEach(
  //       (item: { _id: string; count: number }) => {
  //         counts.set(item._id, item.count);
  //       }
  //     );

  //     setCategoryCounts(counts);

  //     setPagination(result.pagination);

  //   } catch (error) {
  //     console.error("Product fetching failed:", error);
  //   } finally {
  //     setLoading(false);
  //   }
  // }, [selectedCategory, sortBy]);

  // useEffect(() => {
  //   fetchProducts(1, false);
  // }, [fetchProducts]);

  // const handleLoadMore = () => {
  //   if (loading || !pagination.hasNextPage) return;
  //   fetchProducts(pagination.currentPage + 1, true);
  // };

  // if(loading) {
  //   return <h1> products are loading </h1>
  // }

  const [products, setProducts] = useState<Product[]>(initialData?.data || []);
  const router = useRouter();

  const [categoryCounts, setCategoryCounts] = useState<Map<string, number>>(() => {
    const counts = new Map<string, number>();
    if (initialData?.categoryCounts) {
      counts.set(
        "All categories",
        initialData.categoryCounts.reduce((total, item) => total + item.count, 0)
      );
      initialData.categoryCounts.forEach((item) => {
        counts.set(item._id, item.count);
      });
    }
    return counts;
  });

  const [selectedCategory, setSelectedCategory] = useState("All categories");
  const [sortBy, setSortBy] = useState("Featured");

  const [pagination, setPagination] = useState<Pagination>(
    initialData?.pagination || {
      currentPage: 0,
      totalPages: 0,
      totalProducts: 0,
      hasNextPage: false,
    }
  );

  // Only show loading on initial mount if server data wasn't passed
  const [loading, setLoading] = useState(!initialData);
  const isInitialMount = useRef(Boolean(initialData));

  const fetchProducts = useCallback(
    async (page: number, append = false) => {
      try {
        setLoading(true);

        const params = new URLSearchParams({
          page: String(page),
          limit: "8",
          category: selectedCategory,
          sort: sortBy,
        });

        // Relative URL prevents domain/CORS mismatches
        const response = await fetch(`/api/products?${params.toString()}`);
        const result = await response.json();

        if (!result.success) {
          throw new Error(result.message);
        }

        setProducts((prev) => (append ? [...prev, ...result.data] : result.data));

        const counts = new Map<string, number>();
        counts.set(
          "All categories",
          result.categoryCounts.reduce(
            (total: number, item: { count: number }) => total + item.count,
            0
          )
        );

        result.categoryCounts.forEach((item: { _id: string; count: number }) => {
          counts.set(item._id, item.count);
        });

        setCategoryCounts(counts);
        setPagination(result.pagination);
      } catch (error) {
        console.error("Product fetching failed:", error);
      } finally {
        setLoading(false);
      }
    },
    [selectedCategory, sortBy]
  );

  useEffect(() => {
    // Skip initial fetch because server data is already rendered
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    fetchProducts(1, false);
  }, [fetchProducts]);

  const handleLoadMore = () => {
    if (loading || !pagination.hasNextPage) return;
    fetchProducts(pagination.currentPage + 1, true);
  };

  if (loading && products.length === 0) {
    return <h1>Products are loading...</h1>;
  }


  return (
    <section className="flex flex-col lg:flex-row items-start gap-6 mx-auto max-w-7xl lg:gap-9 py-8">

      {/* Sidebar Filters */}
      <aside className="w-full lg:w-60 shrink-0 rounded-lg border border-stone-200 bg-white p-5 lg:sticky lg:top-8 lg:self-start">

        <h2 className="text-xl font-bold text-[#D4AF37]">
          Filters
        </h2>

        <div className="my-5 h-px bg-stone-200" />

        {/* Categories */}
        <div className="space-y-3">
          <h3 className="text-base font-bold text-[#D4AF37]">
            Category
          </h3>

          <label className="flex cursor-pointer items-center gap-2.5">
            <input
              type="radio"
              name="category"
              checked={selectedCategory === "All categories"}
              onChange={() => setSelectedCategory("All categories")}
              className="accent-[#D4AF37]"
            />

            <span className="flex-1 font-bold text-stone-800">
              All categories
            </span>

            <span className="text-sm text-stone-600">
              {categoryCounts.get("All categories") ?? 0}
            </span>
          </label>

          {Array.from(categoryCounts.entries())
            .filter(([name]) => name !== "All categories")
            .map(([name, count]) => (
              <label
                key={name}
                className="flex cursor-pointer items-center gap-2.5"
              >
                <input
                  type="radio"
                  name="category"
                  checked={selectedCategory === name}
                  onChange={() => setSelectedCategory(name)}
                  className="accent-[#D4AF37]"
                />

                <span className="flex-1 text-stone-800">
                  {name}
                </span>

                <span className="text-sm text-stone-600">
                  {count}
                </span>
              </label>
            ))}
        </div>

        <div className="my-5 h-px bg-stone-200" />

        {/* Price Range - Static for now */}
        <div className="space-y-3.5">
          <h3 className="text-base font-bold text-[#D4AF37]">
            Price range
          </h3>

          <div className="h-1 rounded-full bg-[#D4AF37]" />

          <div className="flex gap-2.5">
            <div className="flex-1">
              <label className="mb-1 block text-xs text-stone-600">
                Min
              </label>
              <div className="rounded-md border border-stone-200 px-2.5 py-2 text-base text-stone-800">
                ₹0
              </div>
            </div>

            <div className="flex-1">
              <label className="mb-1 block text-xs text-stone-600">
                Max
              </label>
              <div className="rounded-md border border-stone-200 px-2.5 py-2 text-base text-stone-800">
                ₹6,500
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Products Section */}
      <div className="min-w-0 flex-1">

        {/* Header */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <p className="font-bold text-[#09273A]">
            {pagination.totalProducts} products
          </p>

          <div className="flex items-center gap-2 rounded-md border border-stone-200 bg-white px-3.5 py-2.5">
            <span className="text-sm text-stone-600">
              Sort by:
            </span>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="max-w-40 bg-transparent text-sm font-bold outline-none"
            >
              <option>Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Name: A to Z</option>
            </select>

            <ChevronDown size={16} className="text-stone-800" />
          </div>
        </div>

        {/* Product Grid */}
        {products.length > 0 ? (
          <>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">

              {products.map((product) => (
                <div
                  key={product._id}
                  onClick={() => { router.push(`/products/${product._id}?category=${product.category}`); }}
                  className="group overflow-hidden rounded-lg border border-stone-200 bg-white transition-shadow hover:shadow-md"
                >
                  {/* Product Image */}
                  <div className="overflow-hidden bg-[#F5F2E9]">
                    <img
                      src={product.images?.[0] || "/placeholder.png"}
                      alt={product.title}
                      loading="lazy"
                      className="h-44 w-full object-cover sm:h-56 "
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex flex-col gap-1.5 p-3.5">
                    <p className="text-xs font-medium text-stone-600">
                      {product.category}
                    </p>

                    <h3 className="line-clamp-1 text-lg font-bold text-[#D4AF37]">
                      {product.title}
                    </h3>
                    <p className="text-[12px] text-stone-600">⭐ {product.rating} {" "} Customer Rating</p>

                    <div className="flex items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-lg font-bold">
                          ₹{product.discountPrice}
                        </span>

                        <span className="text-sm text-stone-500 line-through">
                          ₹{product.originalPrice}
                        </span>
                      </div>

                    </div>
                  </div>
                </div>
              ))}
            </div>
            {pagination.hasNextPage && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={handleLoadMore}
                  disabled={loading}
                  className="rounded-md bg-[#09273A] px-8 py-3
                       font-bold text-white transition
                       hover:bg-[#D4AF37] hover:text-[#09273A]
                       disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? "Loading..." : "Load More"}
                </button>
              </div>
            )}
            {!pagination.hasNextPage && products.length > 0 && (
              <p className="mt-8 text-center text-sm text-stone-500">
                You've viewed all products.
              </p>
            )}
          </>
        ) : (
          <div className="rounded-lg border border-stone-200 py-16 text-center">
            <p className="text-lg font-bold text-stone-800">
              products are loading...
            </p>
            <p className="mt-1 text-sm text-stone-500">
              Try selecting another category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
