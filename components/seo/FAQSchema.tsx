interface FAQs {
  category: string;
  question: string;
  answer: string;
}

export const faqData : FAQs[] = [
    {
        category: "Orders",
        question: "How can I place an order?",
        answer: "Browse our products, select your preferred item, add it to your cart, and proceed to checkout to complete your order."
    },
    {
        category: "Orders",
        question: "Can I modify or cancel my order?",
        answer: "You can contact our support team as soon as possible to request an order modification or cancellation. Requests depend on the order's processing status."
    },
    {
        category: "Payments",
        question: "What payment methods do you accept?",
        answer: "Available payment methods are displayed during checkout. You can select from the options supported for your order."
    },
    {
        category: "Payments",
        question: "Is my payment information secure?",
        answer: "We take payment security seriously and use supported payment processing services to help protect your transaction."
    },
    {
        category: "Shipping",
        question: "How long does delivery take?",
        answer: "Delivery time depends on your location and product availability. You can check the estimated delivery details during checkout."
    },
    {
        category: "Shipping",
        question: "How can I track my order?",
        answer: "Once your order is shipped, tracking details will be shared through the contact information provided during checkout, where available."
    },
    {
        category: "Returns",
        question: "Can I return or exchange a product?",
        answer: "Return and exchange eligibility depends on the product and our return policy. Please contact support with your order details for assistance."
    },
    {
        category: "Returns",
        question: "What should I do if I receive a damaged product?",
        answer: "Contact our support team with your order details and clear photos of the issue so we can help you with the next steps."
    },
    {
        category: "Account",
        question: "Do I need an account to shop?",
        answer: "Creating an account helps you manage your orders and account details. Available checkout options will be shown on the website."
    }
];

export default function FAQSchema() {

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.map((faq: FAQs) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema),
      }}
    />
  );
}