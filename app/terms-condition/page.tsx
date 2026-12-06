import Privacies, { Sector } from '@/components/privacy/Privacies'
import PrivacyHero from '@/components/privacy/PrivacyHero';
import JsonLd from '@/components/seo/JsonLD';
import React from 'react'
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | Website Usage & Shopping Policies | K-Wear Clothes",

  description:
    "Read the K-Wear Clothes Terms and Conditions to understand our website usage rules, shopping policies, orders, payments, shipping, returns, and customer responsibilities.",

  alternates: {
    canonical: "https://k-wear-clothes.vercel.app/terms-condition",
  },

  openGraph: {
    title: "Terms & Conditions | K-Wear Clothes",

    description:
      "Review the terms and conditions for using K-Wear Clothes, including online shopping rules, order processing, payment policies, shipping, returns, and customer responsibilities.",

    url: "https://k-wear-clothes.vercel.app/terms-condition",
    siteName: "K-Wear Clothes",

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "K-Wear Clothes Terms and Conditions",
      },
    ],

    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Terms & Conditions | K-Wear Clothes",
    description:
      "Understand K-Wear Clothes website rules, shopping policies, orders, payments, shipping, and returns.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
  },

  keywords: [
    "K-Wear terms and conditions",
    "K-Wear shopping policies",
    "online shopping terms",
    "order and payment policies",
    "shipping and return conditions",
    "K-Wear Clothes",
  ],
};

const sections: Sector[] = [
    {
        id: "using-our-store",
        title: "Using our store",
        para: [
            "These draft terms describe the proposed conditions for browsing and shopping with K-Wears. Please read them together with our Privacy policy and any delivery or returns information shown before checkout.",
            "You must be legally able to enter into a purchase agreement, or have any permission required by local law. Provide accurate account and contact details, keep your login secure, and let us know if you suspect unauthorised use.",
        ],
    },
    {
        id: "products-and-pricing",
        title: "Products and pricing",
        para: [
            "Product descriptions, size guides and photographs help you choose your items. Colours may vary between screens, and availability may change. Check the selected size, colour, quantity and product details before placing an order.",
            "The price, currency, applicable taxes and delivery charges should be shown before you confirm payment. If a material pricing or description error affects an order, we will contact you about the available options, subject to applicable consumer law.",
        ],
    },
    {
        id: "orders-and-payments",
        title: "Orders and payments",
        para: [
            "Placing an order is a request to purchase the items in your basket. An order acknowledgement confirms receipt of that request; the final terms must clearly state when an order is accepted and the purchase agreement is formed.",
            "Use an authorised payment method and provide accurate billing information. Orders may require payment or fraud checks. If an order cannot be fulfilled, we will explain the next steps and arrange any refund required by law.",
        ],
    },
    {
        id: "shipping-and-delivery",
        title: "Shipping and delivery",
        para: [
            "Available delivery destinations, charges and estimated timeframes should be displayed at checkout. Delivery estimates are not guaranteed dates unless expressly stated. Please provide a complete address and a phone number where needed for delivery.",
            "If a parcel is late, missing or arrives damaged, contact K-Wears with your order details. The final policy must confirm delivery responsibilities, any customs charges and how delivery issues are resolved without limiting mandatory consumer rights.",
        ],
    },
    {
        id: "cancellations-returns-and-refunds",
        title: "Cancellations, returns and refunds",
        para: [
            "Contact K-Wears promptly if you want to change or cancel an order. Whether a change is possible may depend on the order’s fulfilment status and your rights under applicable law.",
            "Return eligibility, time limits, item-condition requirements, exclusions, return costs and refund timing must be confirmed in the published returns policy and made available before purchase. Nothing in these terms removes rights relating to faulty, damaged or incorrectly supplied goods.",
        ],
    },
    {
        id: "offers-and-promotional-codes",
        title: "Offers and promotional codes",
        para: [
            "Promotions may have separate eligibility rules, expiry dates, exclusions and usage limits. Read the conditions displayed with each offer before using a code or completing your purchase.",
            "An offer should only be combined with another discount where its conditions allow this. Any cancellation or correction of a promotion must comply with applicable law and respect rights attached to orders already accepted.",
        ],
    },
    {
        id: "acceptable-use-and-ownership",
        title: "Acceptable use and ownership",
        para: [
            "Use the store lawfully. Do not attempt to access other accounts, disrupt the website, introduce malicious software, submit fraudulent orders or misuse another person’s information. Any restriction of access must respect applicable law and existing purchase rights.",
            "K-Wears and its licensors retain rights in protected branding, photographs, text and website materials. Do not reproduce or commercially reuse them without permission, except where law permits. Our Privacy policy explains how personal information is handled.",
        ],
    },
    {
        id: "service-availability-and-liability",
        title: "Service availability and liability",
        para: [
            "We aim to keep product information accurate and the store available, but maintenance, technical faults or events outside our reasonable control may interrupt service. Contact us if a problem affects your order or access to the store.",
            "Any limits on warranties, liability or available remedies must be reviewed for the regions served. These terms do not exclude liability that cannot legally be excluded, or reduce mandatory consumer protections. No blanket waiver of statutory rights is intended.",
        ],
    },
    {
        id: "applicable-law-and-updates",
        title: "Applicable law and updates",
        para: [
            "The published terms must identify the contracting legal entity, applicable law and any dispute-resolution process. Any choice of law or forum must preserve the mandatory protections available to consumers where they live.",
            "We may update these terms as the store changes. Revised terms should show an updated date and apply prospectively, subject to law; changes should not remove rights attached to an existing order. Contact K-Wears first if you have a concern so we can try to resolve it.",
        ],
    },
    {
        id: "contact-us",
        title: "Contact us",
        para: [
            "For questions about these terms, an order, delivery or a return, use the contact details in the footer. Include your order reference where relevant, but never send full payment-card details or your account password.",
            "Before publication, confirm K-Wears’ legal business name, registered address, customer-service contact, contract-acceptance point and all region-specific purchase, delivery and returns requirements.",
        ],
    },
];

const termsSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Terms and Conditions",
    "url": "https://k-wear-clothes.vercel.app/terms-condition",
    "description": "Read the K-Wear Clothes Terms and Conditions covering website usage, orders, payments, shipping, returns, and customer responsibilities.",
    "isPartOf": {
        "@type": "WebSite",
        "name": "K-Wear Clothes",
        "url": "https://k-wear-clothes.vercel.app"
    }
};

export default function page() {
    return (
        <>
            <JsonLd data={termsSchema} />
            <PrivacyHero heading="Terms and conditions" link="Terms and conditions" paragraph="A few things to know before you shop. Read the terms for using our store,
placing an order and getting support from K-Wears." draft="DRAFT FOR REVIEW  •  Updated 30 November 2026" />

            <Privacies data={sections} />
        </>
    )
}
