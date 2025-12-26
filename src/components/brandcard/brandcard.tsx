import Image from "next/image";
import Link from "next/link";
import { Card } from "../ui/card";


export default function BrandCard({
  brandId,
  brandImage,
  brandName
}: {
  brandId: string;
  brandImage: string;
  brandName: string;
}) {
  return (
    <>
      <Link href={`/brand/${brandId}`}>
        <Card className="cursor-pointer text-center rounded-2xl shadow-md hover:shadow-xl hover:scale-105 transition-all duration-500">
          <Image
            src={brandImage}
            alt={brandName}
            width={100}
            height={100}
            className="object-contain w-full mx-auto"
          />

          <p className="text-center  font-semibold py-4 text-lg">
            {brandName}
          </p>
        </Card>
      </Link>
    </>
  );
}
