"use server"
import { getUserToken } from "@/app/helpres/getusertoken";
import { IAddToCart } from "@/interface/IAddToCart";
import { IResGetCart } from "@/interface/IGetCart";


export async function deleteCartAction(productId: string) {
    const token = await getUserToken()
    const response = await fetch(
        `${process.env.API}/cart/${productId}`,
        {
            method: "DELETE",
            headers: {
                token: token!
            },
        }
    );
    const data: IResGetCart = await response.json();
    return data
}