import CTA from "@/components/Home/CTA";
import Testimonials from "@/components/Home/Testimonials";
import type { ReactNode } from "react";

export default function CategoryLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <>
            {children}
            <Testimonials />
            <CTA />
        </>
    );
}