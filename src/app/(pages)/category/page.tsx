import { Card } from "@/components/ui/card";
import { IAllCategory } from "./../../../interface/IAllCategory";
import Image from "next/image";
import Link from "next/link";
import CategoryCard from "@/components/categorycard/categorycard";

export default async function Category() {
  const response = await fetch(
    `${process.env.API}/categories`
  );
  const { data: categories }: { data: IAllCategory[] } = await response.json();

  return (
    <section>
      <h2 className="text-2xl text-blue-600 font-semibold text-center my-3">
        All Categories
      </h2>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-5">
        {categories.map((category) => (
          <CategoryCard
            key={category._id}
            categoryId={category._id}
            categoryImage={category.image}
            categoryName={category.name}
          />
        ))}
      </div>
    </section>
  );
}
