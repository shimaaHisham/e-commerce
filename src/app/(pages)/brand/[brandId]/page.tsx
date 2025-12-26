import { ISpecificBrand } from "@/interface/ISpecificBrand";
import { Params } from "next/dist/server/request/params";
import Image from "next/image";

export default async function BrandDetails({ params }: { params: Params }) {
  const { brandId } = await params;

  const response = await fetch(`${process.env.API}/brands/${brandId}`);
  const { data: brand }: { data: ISpecificBrand } = await response.json();
  console.log(brand);

  return (
    <section className="flex justify-center items-center min-h-[80vh]">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 text-center">
        <Image
          src={brand.image}
          alt={brand.name}
          width={180}
          height={180}
          className="mx-auto object-contain"
        />
        <h1 className="text-3xl font-bold text-blue-600 mt-4">{brand.name}</h1>
        <p className="text-gray-500 mt-1">@{brand.slug}</p>
      </div>
    </section>
  );
}
