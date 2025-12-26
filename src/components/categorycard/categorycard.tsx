import Image from "next/image";
import Link from "next/link";
import { Card } from "../ui/card";


export default function CategoryCard({
  categoryId,
  categoryImage,
  categoryName
}: {
  categoryId: string;
  categoryImage: string;
  categoryName: string;
}) {
  return (
    <>
      <Link href={`/category/${categoryId}`}>
        <Card className="cursor-pointer rounded-2xl shadow-md hover:shadow-xl hover:scale-105 transition-all duration-500">
          <Image
            src={categoryImage}
            alt={categoryName}
            width={100}
            height={100}
            className="object-contain w-full h-55"
          />

          <p className="text-center  font-semibold py-4 text-lg">
            {categoryName}
          </p>
        </Card>
      </Link>
    </>
  );
}
