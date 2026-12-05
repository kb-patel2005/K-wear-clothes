"use client";

import React from 'react'
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export interface Circles {
    id: number;
    src: string;
}

export default function ProductGallery({wid, circles}:{wid: string, circles: Circles[]}) {
    const [active, setActive] = useState(0);
    const total = circles.length;

    const getPosition = (index: number) => {
        let position = (index - active + total) % total;

        if (position > total / 2) {
            position -= total;
        }

        return position;
    };

    useEffect(() => {
        const interval = setInterval(() => {
            setActive((prev) => (prev + 1) % circles.length);
        }, 1500);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className={`relative flex h-[550px] w-full items-center justify-center overflow-clip rounded-2xl`}>

            <div className="relative flex h-full w-full items-center justify-center">

                {circles.map((item, index) => {
                    const position = getPosition(index);
                    const visible = Math.abs(position) <= 2;

                    return (
                        <motion.button
                            key={item.id}
                            type="button"
                            onClick={() => setActive(index)}
                            className="absolute flex h-[300px] w-[240px] items-center justify-center rounded-2xl"
                            initial={false}
                            animate={{
                                x: position * 155,
                                scale:
                                    position === 0
                                        ? 1.6
                                        : Math.abs(position) === 1
                                            ? 0.75
                                            : 0.5,
                                opacity: visible ? (position === 0 ? 1 : 0.5) : 0,
                                rotateY: position * -18,
                                z: position === 0 ? 150 : -Math.abs(position) * 80,
                            }}
                            transition={{
                                duration: 0.9,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            style={{
                                zIndex: 10 - Math.abs(position),
                                transformStyle: "preserve-3d",
                                pointerEvents: visible ? "auto" : "none",
                            }}
                        >
                            <div className="relative flex h-full w-full items-center justify-center">

                                {/* Ground Shadow */}
                                <div className="absolute bottom-4 left-1/2 h-6 w-[65%] -translate-x-1/2 rounded-full bg-black/25 blur-xl" />

                                {/* Product */}
                                <motion.img
                                    src={item.src}
                                    alt={`K-waer clothes collection`}
                                    className="relative z-10 h-full w-full object-contain p-2"
                                    animate={{
                                        y: position === 0 ? [0, -7, 0] : 0,
                                    }}
                                    transition={{
                                        duration: 3,
                                        repeat: position === 0 ? Infinity : 0,
                                        ease: "easeInOut",
                                    }}
                                    style={{
                                        filter: "drop-shadow(0px 12px 10px rgba(0,0,0,0.2))",
                                    }}
                                />
                            </div>
                        </motion.button>
                    );
                })}
            </div>
        </div>
    );
}
