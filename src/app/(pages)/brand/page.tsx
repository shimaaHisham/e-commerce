import BrandCard from "@/components/brandcard/brandcard";
import { IAllBrands } from "@/interface/IAllBrands";

export default async function Brand() {
  const response = await fetch(`${process.env.API}/brands`);
  const {data :brands} :{data:IAllBrands[]} = await response.json();

  return (
    <section>
      <h2 className="text-2xl text-blue-600 font-semibold text-center my-3">
        All Brands
      </h2>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-5">
     {
      brands.map( (brand)=> <BrandCard brandId={brand._id} key={brand._id} brandImage={brand.image} brandName={brand.name}/> )
     }
      </div>
    </section>
  );
}
