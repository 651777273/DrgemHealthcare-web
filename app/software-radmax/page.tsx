import type { Metadata } from "next";
import { ProductDetailView } from "@/components/products/ProductDetailView";
import { PRODUCT_PAGES } from "@/lib/data/products";

const product = PRODUCT_PAGES["software-radmax"];

export const metadata: Metadata = {
  title: product.metaTitle,
  description: product.metaDescription,
};

export default function RadmaxPage() {
  return <ProductDetailView product={product} />;
}
