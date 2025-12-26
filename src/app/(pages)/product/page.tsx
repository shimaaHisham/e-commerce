import ProductCard from "@/components/productcard/productcard";
import { Daum } from "@/interface/IAllProduct";

export default async function Product() {
  const response = await fetch(
    `${process.env.API}/products`
  );
  const { data: products }: { data: Daum[] } = await response.json();


  return (
    <section className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {products.map((product) => (
        <ProductCard
          key={product._id}
          image={product.imageCover}
          brandName={product.brand.name}
          categoryName={product.category.name}
          price={product.price}
          title={product.title}
          ratingAverage={product.ratingsAverage}
          productId={product._id}
        />
      ))}
    </section>
  );
}
