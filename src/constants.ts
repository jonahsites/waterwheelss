export interface Service {
  id: string;
  name: string;
  description: string;
  price: string;
  duration: string;
  category: "maritime" | "lifestyle" | "concierge";
}

export const SERVICES: Service[] = [
  {
    id: "1",
    name: "Bespoke Yacht Commission",
    description: "Start-to-finish engineering of your custom maritime legacy. From initial sketches to maiden voyage.",
    price: "Inquiry Only",
    duration: "24+ Months",
    category: "maritime"
  },
  {
    id: "2",
    name: "Elite Lifestyle Management",
    description: "24/7 global concierge services. Access to the world's most exclusive events and locales.",
    price: "$5,000 / mo",
    duration: "Annual",
    category: "lifestyle"
  },
  {
    id: "3",
    name: "Private Port Logistics",
    description: "Seamless global transport and priority docking in over 500 private harbors worldwide.",
    price: "$1,200+",
    duration: "Per Event",
    category: "concierge"
  },
  {
    id: "4",
    name: "Aeronautical Integration",
    description: "Bespoke helicopter and jet integration for your yacht, ensuring seamless multi-modal transit.",
    price: "$25,000+",
    duration: "Custom",
    category: "maritime"
  },
  {
    id: "5",
    name: "The Society Membership",
    description: "Full access to our global network of experts, artisans, and exclusive maritime hubs.",
    price: "$15,000",
    duration: "Initiation",
    category: "lifestyle"
  }
];
