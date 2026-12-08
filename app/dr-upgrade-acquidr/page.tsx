import type { Metadata } from "next";
import { ProductDetailView } from "@/components/products/ProductDetailView";
import { PRODUCT_PAGES } from "@/lib/data/products";

const product = PRODUCT_PAGES["dr-upgrade-acquidr"];

export const metadata: Metadata = {
  title: product.metaTitle,
  description: product.metaDescription,
};

export default function AcquiDrPage() {
  return <ProductDetailView product={product} />;
}
