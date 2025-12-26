import AddToCart from "@/components/addtocart/addtocart";
import ImageCarsoul from "@/components/imageCarsoul/imagecrasoul";
import MyStarIcon from "@/components/mystaricon/mystaricon";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ISpecificProduct } from "@/interface/ISpecificPeoduct";
import { Params } from "next/dist/server/request/params";

export default async function ProductDetails({ params }: { params: Params }) {
  const { productId } = await params;

  const response = await fetch(
    `${process.env.API}/products/${productId}`
  );
  const { data: product }: { data: ISpecificProduct } = await response.json();


  return (
    <section>
      <Card className="grid sm:grid-cols-1 md:grid-cols-2 w-full  md:w-3/4 mx-auto items-center">
        <div>
          <ImageCarsoul imageSrc={product.images} title={product.title}/>
        </div>
        <div>
          <CardHeader>
            <CardDescription> {product.brand.name} </CardDescription>
            <CardTitle> {product.title} </CardTitle>
            <CardDescription> {product.category.name} </CardDescription>
          </CardHeader>
          <CardContent className="my-5">
            <div className="flex gap-1">
              <div className="flex gap-1">
                <MyStarIcon />
                <MyStarIcon />
                <MyStarIcon />
                <MyStarIcon />
              </div>
              <p> ( {product.ratingsQuantity} ) </p>
            </div>
            <div className="flex justify-between mt-4">
              <div>
                <p className="font-bold"> {product.price} EGP </p>
              </div>
              <p  className="font-bold"> Quantitie: {product.quantity} </p>
            </div>
          </CardContent>
          <CardFooter>
            <AddToCart productId={product._id}/>
          </CardFooter>
        </div>
      </Card>
    </section>
  );
}
