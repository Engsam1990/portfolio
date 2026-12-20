export interface KesPackageBooking {
  id: string;
  title: string;
}

export interface KesPackage {
  id: string;
  title: string;
  tagline: string;
  priceAmount: number;
  priceLabel: string;
  popular: boolean;
  features: string[];
  bookingService: KesPackageBooking;
}

// Prices confirmed by the site owner on 24 Oct 2026.
// KES packages for Kenyan clients; USD rates on the same page are for international clients.
export const KES_PACKAGES: KesPackage[] = [
  {
    id: "starter",
    title: "Starter Website",
    tagline: "A simple 3–5 page business website that looks sharp on every phone.",
    priceAmount: 35000,
    priceLabel: "KES 35,000",
    popular: false,
    features: [
      "3–5 responsive pages",
      "Mobile-first design",
      "Contact form included",
      "Basic on-page SEO",
      "Domain & hosting setup assistance",
    ],
    bookingService: { id: "", title: "Starter Website Package (KES 35,000)" },
  },
  {
    id: "business",
    title: "Business Website",
    tagline: "A complete business site with a blog, SEO setup, and M-Pesa or email integration.",
    priceAmount: 85000,
    priceLabel: "KES 85,000",
    popular: true,
    features: [
      "Up to 10 pages",
      "Blog or news section",
      "Full SEO setup & Search Console",
      "M-Pesa or email integration",
      "Analytics setup",
      "Site walkthrough & training",
    ],
    bookingService: { id: "", title: "Business Website Package (KES 85,000)" },
  },
  {
    id: "ecommerce",
    title: "E-commerce / Custom Web App",
    tagline: "A full web application with a database, admin dashboard, and payment integration.",
    priceAmount: 180000,
    priceLabel: "KES 180,000",
    popular: false,
    features: [
      "Full custom web application",
      "Product catalog & shopping cart",
      "Database & admin dashboard",
      "M-Pesa & card payment integration",
      "Order & customer notifications",
      "Deployment & launch support",
    ],
    bookingService: { id: "", title: "E-commerce / Custom Web App Package (KES 180,000)" },
  },
];

export const DISCOVERY_CALL = {
  title: "Free Discovery Call",
  description:
    "A free 30-minute call to talk through your idea, scope, budget and timeline — no obligation, no pressure.",
  bookingService: { id: "", title: "Free Discovery Call (30 minutes, free)" },
};
