import Privacies from "@/components/privacy/Privacies";
import PrivacyHero from "@/components/privacy/PrivacyHero";
import JsonLd from "@/components/seo/JsonLD";

import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Privacy Policy | Data Protection & Privacy | K-Wear Clothes",

    description:
        "Read the K-Wear Clothes Privacy Policy to understand how we collect, use, store, and protect your personal information when you browse or shop on our website.",

    alternates: {
        canonical: "https://k-wear-clothes.vercel.app/privacy-policy",
    },

    openGraph: {
        title: "Privacy Policy | K-Wear Clothes",

        description:
            "Learn how K-Wear Clothes handles your personal information, protects your privacy, and manages data collected through our website and shopping services.",

        url: "https://k-wear-clothes.vercel.app/privacy-policy",
        siteName: "K-Wear Clothes",

        images: [
            {
                url: "/og-image.jpg",
                width: 1200,
                height: 630,
                alt: "K-Wear Clothes Privacy Policy",
            },
        ],

        locale: "en_IN",
        type: "website",
    },

    twitter: {
        card: "summary_large_image",
        title: "Privacy Policy | K-Wear Clothes",
        description:
            "Understand how K-Wear Clothes collects, uses, and protects your personal information.",
        images: ["/og-image.jpg"],
    },

    robots: {
        index: true,
        follow: true,
    },

    keywords: [
        "K-Wear privacy policy",
        "K-Wear data protection",
        "customer privacy",
        "personal information protection",
        "online shopping privacy",
        "K-Wear Clothes",
    ],
};

const sections = [
    {
        id: "collect",
        title: "Information we collect",
        para: [
            "When you place an order, create an account or contact us, you may provide your name, email address, phone number, billing and delivery addresses, and order details.",
            "Browsing may also generate technical information such as your IP address, browser, device, pages viewed and cookie preferences.Payment providers may process payment details to complete your purchase.",
        ]
    },
    {
        id: "use",
        title: "How we use information",
        para: [
            "We use personal information to process and deliver orders, manage accounts, handle returns, provide customer support and send service updates.",
            "Information may also help us improve our store, prevent fraud and meet legal obligations. Marketing messages should only be sent where permitted, with a clear way to unsubscribe."
        ]
    },
    {
        id: "share",
        title: "When information is shared",
        para: [
            "Information may be shared with service providers that support payments, delivery, website hosting and customer support, where needed to provide those services.",
            "Disclosure may also be necessary to comply with law, protect rights or support a business transfer. The final policy must identify any advertising partners and any sale or sharing of personal information under applicable law."
        ]
    },
    {
        id: "cookies",
        title: "Cookies and similar technologies",
        para: [
            "Cookies can keep your basket active, remember preferences and help us understand how the store is used. Some are needed for the website to work; others support analytics or marketing.",
            "You can manage cookies through your browser and any cookie controls offered by the store. Blocking some cookies may affect checkout or other features."
        ]
    },
    {
        id: "retention",
        title: "Retention and security",
        para: [
            "Information should be kept only for as long as needed for the purposes described here, including order records, disputes and legal requirements. Retention periods must be confirmed before this policy is published.",
            "Appropriate technical and organisational safeguards should protect personal information. No online service or method of transmission can guarantee absolute security."
        ]
    },
    {
        id: "rights",
        title: "Your choices and privacy rights",
        para: [
            "Depending on where you live, you may have rights to access, correct, delete or receive a copy of your personal information, restrict or object to certain uses, or withdraw consent.",
            "You can update account details in your profile and unsubscribe from marketing using the instructions in those messages. Contact us to make a privacy request; identity verification may be needed. You may also have the right to complain to your local data protection authority."
        ]
    },
    {
        id: "international",
        title: "International processing",
        para: [
            "Service providers may process information outside the country where you live. Where required, appropriate safeguards must be used for cross-border transfers. The final policy should name relevant locations and the safeguards that apply."
        ]
    },
    {
        id: "children",
        title: "Children’s privacy",
        para: [
            "The store is not intended to collect personal information from children without any consent required by law. If you believe a child has provided information inappropriately, contact us so the matter can be reviewed and the information removed where appropriate."
        ]
    },
    {
        id: "changes",
        title: "Changes to this policy",
        para: [
            "This policy may be updated as the store and privacy requirements change. The latest version should appear on this page with a revised date. Material changes should be communicated as required by applicable law."
        ]
    },
    {
        id: "contact",
        title: "Contact us",
        para: [
            "Questions about your information or a privacy request? Use the contact details in the footer to reach K-Wears.",
            "Before publication, confirm the responsible legal entity, a dedicated privacy contact, applicable rights and response periods for the regions served."
        ]
    },
];

const privacySchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Privacy Policy",
    "url": "https://k-wear-clothes.vercel.app/privacy-policy",
    "description": "Read the K-Wear Clothes Privacy Policy to understand how we collect, use, protect, and manage your personal information.",
    "isPartOf": {
        "@type": "WebSite",
        "name": "K-Wear Clothes",
        "url": "https://k-wear-clothes.vercel.app/"
    }
};

export default function PrivacyPage() {
    return (
        <>
            <JsonLd data={privacySchema} />
            <PrivacyHero heading="Privacy policy" link="privacy-policy" paragraph="Your trust is part of everything we do. Learn how K-Wears handles your personal information when you browse, shop and connect with us." draft="DRAFT FOR REVIEW • Updated 30 November 2026" />
            <Privacies data={sections} />

        </>
    )
}