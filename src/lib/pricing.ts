export const trialLimits = {
  orders: 250,
  days: 30,
} as const;

/** Public merchant fee — do not publish church giving rates here. */
export const transactionFee = {
  rateLabel: "7.5%",
  ratePercent: 7.5,
  unit: "per completed order",
  headline: "One simple fee",
  description:
    "No monthly subscription plans. Businesses and event vendors pay the same rate on completed orders only.",
  features: [
    "7.5% per completed order after the Free Trial",
    "No fee during the Free Trial",
    "No monthly subscription",
    "Same rate for businesses and event vendors",
    "Cancelled, failed, draft, and abandoned orders are not billed",
    "Payment provider fees (such as Paystack) are separate",
  ],
  billingNote: "Only completed orders are billed. Your current fee is 7.5% per completed order.",
  cta: "Get Started",
  ctaNote: "Start with a complimentary Free Trial — no credit card required.",
} as const;

export const pricingFaq = [
  {
    question: "Is Seren Nudge free?",
    answer: `Every new business receives a complimentary Free Trial for ${trialLimits.days} days or ${trialLimits.orders} orders, whichever comes first. There is no fee during the trial. Once the trial ends, you continue on Seren Nudge at 7.5% per completed order — there are no monthly subscription plans.`,
  },
  {
    question: "What is the fee after the Free Trial?",
    answer:
      "Your current fee is 7.5% per completed order. There are no Starter or Pro plans. Cancelled, failed, draft, and abandoned orders are not billed. Payment provider fees charged by Paystack or other processors are separate.",
  },
  {
    question: "Do event vendors pay a different rate?",
    answer:
      "No. Event vendors pay the same 7.5% per completed order. There is no monthly subscription and no per-order flat fee.",
  },
  {
    question: "When is an order billed?",
    answer:
      "Only when an order is completed after the Free Trial. During the trial there is no fee. Cancelled, failed, draft, and abandoned orders are not charged.",
  },
] as const;
