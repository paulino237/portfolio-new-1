import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "UnpaidUI — Stop Paying for Templates. Start Shipping.",
  description:
    "The open-source rebellion against overpriced template marketplaces. Hand-crafted, production-ready templates built with Next.js, Tailwind CSS & Framer Motion. 100% free forever.",
  openGraph: {
    title: "UnpaidUI — Stop Paying for Templates. Start Shipping.",
    description:
      "Premium landing page templates rebuilt from scratch. Free forever for every builder. No license, no paywall.",
    url: "/unpaidui",
    siteName: "UnpaidUI",
    type: "website",
    images: [
      {
        url: "/unpaidui/og-image.png",
        width: 1200,
        height: 630,
        alt: "UnpaidUI Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "UnpaidUI — Stop Paying for Templates. Start Shipping.",
    description:
      "Premium landing page templates rebuilt from scratch. Free forever for every builder. No license, no paywall.",
    images: ["/unpaidui/og-image.png"],
  },
};

export default function UnpaidUILayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
