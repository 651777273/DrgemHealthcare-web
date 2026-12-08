import type { Metadata } from "next";
import { ProductDetailView } from "@/components/products/ProductDetailView";
import { PRODUCT_PAGES } from "@/lib/data/products";

const product = PRODUCT_PAGES.promo;

export const metadata: Metadata = {
  title: product.metaTitle,
  description: product.metaDescription,
};

export default function PromoPage() {
  return <ProductDetailView product={product} />;
}
