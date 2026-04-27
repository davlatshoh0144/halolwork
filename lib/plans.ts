export type Plan = {
  id: "free" | "pro" | "business";
  name: string;
  price: string;
  features: string[];
};

export const plans: Plan[] = [
  {
    id: "free",
    name: "Free",
    price: "0 UZS/month",
    features: [
      "Create profile",
      "View jobs",
      "3 QR verifications per month",
    ],
  },
  {
    id: "pro",
    name: "Pro Master",
    price: "49,000 UZS/month",
    features: [
      "Unlimited posts",
      "Unlimited QR verifications",
      "Higher visibility",
      "Trust badge",
    ],
  },
  {
    id: "business",
    name: "Business",
    price: "149,000 UZS/month",
    features: [
      "For teams/agencies",
      "Multiple workers",
      "Advanced analytics",
      "Priority verification",
    ],
  },
];
