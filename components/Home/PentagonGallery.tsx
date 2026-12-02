
"use client";

import { useState } from "react";

const circles = [
  {
    id: 1,
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNsb5maYpqnkwELPOXfaMugywhRNcCDn7PMO3FXtNA8Q&s=10",
  },
  {
    id: 2,
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqlqvGUxxs2uqtorubnubJl-WS8vhyvCU0AhHuTao8NA&s=10",
  },
  {
    id: 3,
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQta7RoRL7UjeSi5ivC43DJzqztq5oSi3z5Sxt6DREZmg&s=10",
  },
  {
    id: 4,
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJb4bsfucEZKwJcBLdL088s8Eo1MRgDHnY3Sg6zxfLMw&s=10",
  },
  {
    id: 5,
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZXRClPgxTqXLwmximCnQEnbNb0xVy5wHTyOSfNUaQmA&s=10",
  },
  {
    id: 6,
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsQZtQZSIMHhNAOsLEgjXJGIwXNI92jfXm7O6n-L1aIQ&s=10",
  },
  {
    id: 7,
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzw6lvKMJZqUKJaCF2n9MQrBwFB-09RLiTF8qQ-7x_Kw&s=10",
  },
];

export default function ProductGallery() {
  const [selectedImage, setSelectedImage] = useState(
    circles.find((item) => item.id === 1)?.src ?? circles[0].src
  );

  const Circle = ({ index }: { index: number }) => (
    <button
      type="button"
      onClick={() => setSelectedImage(circles[index].src)}
      aria-label={`Select product ${circles[index].id}`}
      aria-pressed={selectedImage === circles[index].src}
      className={`h-[75px] w-[75px]
        xs:h-[90px] xs:w-[90px]
        sm:h-[115px] sm:w-[115px]
        md:h-[130px] md:w-[130px]
        lg:h-[150px] lg:w-[150px]
        shrink-0 overflow-hidden rounded-full border-2 sm:border-4
        transition-all duration-300 hover:scale-105
        ${
          selectedImage === circles[index].src
            ? "border-1 border-amber-200 shadow-xl shadow-[#D4AF37]"
            : "border-transparent"
        }`}
    >
      <img
        src={circles[index].src}
        alt={`Product ${circles[index].id}`}
        className="h-full w-full object-contain"
      />
    </button>
  );

  return (
    <div className="flex w-fit flex-col items-center justify-center gap-0">

      {/* First Row */}
      <div className="flex items-center justify-center gap-10">
        <Circle index={0} />
        <Circle index={1} />
      </div>

      {/* Second Row */}
      <div className="flex items-center justify-center gap-2 sm:gap-3 lg:gap-4">

        <Circle index={2} />

        {/* Center Hexagon */}
        <div
          className="h-[125px] w-[125px]
            xs:h-[145px] xs:w-[145px]
            sm:h-[180px] sm:w-[180px]
            md:h-[210px] md:w-[210px]
            lg:h-[250px] lg:w-[250px]
            shrink-0 overflow-hidden
            "
          style={{
            clipPath:
              "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
          }}
        >
          <img
            src={selectedImage}
            alt="Selected product"
            className="h-full w-full object-cover"
          />
        </div>

        <Circle index={3} />
      </div>

      {/* Third Row */}
      <div className="flex items-center justify-center gap-10">
        <Circle index={4} />
        <Circle index={5} />
      </div>

    </div>
  );
}
