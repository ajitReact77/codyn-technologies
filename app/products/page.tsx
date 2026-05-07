import type { Metadata } from "next"
import { PageLayout } from "@/components/layout/page-layout"
import ProductsPage from "./products-page"

export const metadata: Metadata = {
  title: "Products & SaaS Ventures | Codyn",
  description:
    "Explore Codyn's in-house software products, SaaS ventures, and digital tools built to solve real-world business problems.",
  keywords: [
    "SaaS products",
    "Codyn products",
    "software ventures",
    "internal tools",
    "Kwicklingo",
    "Luccabot",
    "ManageMy.cafe"
  ],
  openGraph: {
    title: "Products & SaaS Ventures | Codyn Digital Agency",
    description:
      "Explore Codyn's in-house software products and SaaS ventures.",
    url: "https://codyn.in/products",
  },
  alternates: {
    canonical: "https://codyn.in/products",
  },
}

export default function Products() {
  return (
    <PageLayout>
      <ProductsPage />
    </PageLayout>
  )
}
