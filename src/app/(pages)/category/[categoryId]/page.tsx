import { Card } from "@/components/ui/card";
import { ISpecificCategory } from "@/interface/ISpecificCategory";
import { Params } from "next/dist/server/request/params";
import Image from "next/image";

export default async function CategoryDetails({ params }: { params: Params }) {
  const { categoryId } = await params;
  const response = await fetch(
    `${process.env.API}/categories/${categoryId}`
  );
  const { data: category }: { data: ISpecificCategory } = await response.json();

  return (
    <section className="flex justify-center py-20 min-h-screen">
      <Card className="cursor-pointer w-full max-w-2xl rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6">
        <div className="mb-6">
          <Image
            src={category.image}
            alt={category.name}
            width={300}
            height={300}
            className="object-contain w-full h-60"
          />
        </div>
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900mb-2">
            {category.name}
          </h1>
          <p className="text-gray-600 mb-4">
            Explore all products under the
            <span className="font-semibold">{category.name}</span> category.
          </p>
       
        </div>
      </Card>
    </section>
  );
}
