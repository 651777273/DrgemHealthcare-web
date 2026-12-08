import type { Metadata } from "next";
import { ProductCatalogView } from "@/components/products/ProductCatalogView";
import { CATALOG_PAGES } from "@/lib/data/products";

const pageData = CATALOG_PAGES.products;

export const metadata: Metadata = {
  title: pageData.metaTitle,
  description: pageData.metaDescription,
};

export default function ProductsPage() {
  return <ProductCatalogView data={pageData} />;
}
