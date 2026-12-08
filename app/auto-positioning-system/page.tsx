import type { Metadata } from "next";
import { ProductDetailView } from "@/components/products/ProductDetailView";
import { PRODUCT_PAGES } from "@/lib/data/products";

const product = PRODUCT_PAGES["auto-positioning-system"];

export const metadata: Metadata = {
  title: product.metaTitle,
  description: product.metaDescription,
};

export default function AutoPositioningSystemPage() {
  return <ProductDetailView product={product} />;
}
