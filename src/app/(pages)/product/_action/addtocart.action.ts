"use server"
import { getUserToken } from "@/app/helpres/getusertoken";
import { IAddToCart } from "@/interface/IAddToCart";


export async function AddToCartAction(productId: string) {
  const token = await getUserToken()
    const response = await fetch(
        `${process.env.API}/cart`,
        {
            method: "POST",
            headers: {
                token: token!,
                "content-type": "application/json",
            },
            body: JSON.stringify({ productId }),
        }
    );
    const data: { data: IAddToCart } = await response.json();
    return data
}