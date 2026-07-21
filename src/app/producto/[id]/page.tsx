import { getProductById } from "@/data/importex-data";
import ProductDetailView from "@/components/product/ProductDetailView";
import ProductNotFound from "@/components/product/ProductNotFound";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return <ProductNotFound />;
  }

  return <ProductDetailView product={product} />;
}
