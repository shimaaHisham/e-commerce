import { HeartIcon, ShoppingCart } from "lucide-react";
import Image from "next/image";
import AddToCart from "@/components/addtocart/addtocart";
import MyStarIcon from "@/components/mystaricon/mystaricon";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";

export default function ProductCard({
  title,
  brandName,
  image,
  categoryName,
  price,
  ratingAverage,
  productId,
}: {
  title: string;
  brandName: string;
  image: string;
  categoryName: string;
  price: number;
  ratingAverage: number;
  productId:string
}) {
  return (
    <>
      <Card className="shadow-lg hover:shadow-2xl cursor-pointer">
        <Link href={`/product/${productId}`}>
          <CardHeader>
            <Image
              src={image}
              alt={title}
              height={300}
              width={300}
              className="w-full h-[230] object-contain"
            />
            <CardDescription> {brandName} </CardDescription>
            <CardTitle> {title.split(" ", 2).join(" ")} </CardTitle>
            <CardDescription>{categoryName} </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-1">
              <MyStarIcon />
              <MyStarIcon />
              <MyStarIcon />
              <MyStarIcon />
              <p> {ratingAverage} </p>
            </div>
            <p>
              price: <span className="font-bold"> {price} EGP</span>
            </p>
          </CardContent>
        </Link>
        <CardFooter>
          <AddToCart productId={productId}/>
        </CardFooter>
      </Card>
    </>
  );
}
