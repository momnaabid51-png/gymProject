import InfoPageHeader from "@/components/layout/InfoPageHeader";
import FaqAccordion from "@/components/layout/FaqAccordion";

export const metadata = { title: "FAQ | Sabna Gym" };

const faqs = [
  {
    question: "How long does delivery take?",
    answer:
      "Most orders arrive within 2–4 working days for mainland UK. Larger items like racks and cardio machines may take slightly longer — see our Delivery Information page for full timescales by region.",
  },
  {
    question: "Do you offer free delivery?",
    answer:
      "Yes — orders over $300 qualify for free delivery. Orders under that amount have a flat delivery charge calculated at checkout.",
  },
  {
    question: "What is your return policy?",
    answer:
      "We offer hassle-free 30-day returns on all products. Items must be unused and in resaleable condition. See our Return Policy page for the full process.",
  },
  {
    question: "Is my equipment covered by warranty?",
    answer:
      "Every product comes with a minimum 1-year warranty against manufacturing defects. See our Warranty page for coverage details by product type.",
  },
  {
    question: "Can I pay in installments?",
    answer:
      "Yes, you can spread the cost at checkout using our supported payment providers, or pay in full with card, PayPal, Apple Pay or Google Pay.",
  },
  {
    question: "Do you offer cash on delivery?",
    answer:
      "Yes, cash on delivery is available at checkout for eligible orders, subject to a small COD handling fee.",
  },
  {
    question: "How do I track my order?",
    answer:
      "You'll receive a tracking link by email once your order ships. You can also view order status any time from your account page.",
  },
];

export default function FaqPage() {
  return (
    <div>
      <InfoPageHeader
        title="Frequently Asked Questions"
        description="Answers to the questions we hear most. Can't find what you're looking for? Get in touch."
      />
      <div className="container-x max-w-3xl py-16">
        <FaqAccordion faqs={faqs} />
      </div>
    </div>
  );
}
