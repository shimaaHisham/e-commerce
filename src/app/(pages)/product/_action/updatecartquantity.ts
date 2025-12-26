"use server"
import { getUserToken } from "@/app/helpres/getusertoken";
import { IAddToCart } from "@/interface/IAddToCart";
import { IResGetCart } from "@/interface/IGetCart";
import { Product } from './../../../../interface/IAddToCart';


export async function updateCartAction({ count, productId }: { count: string, productId: string }) {
    const token = await getUserToken()
    const res = await fetch(
        `${process.env.API}/cart/${productId}`,
        {
            method: "PUT",
            headers: {
                token: token!,
                "content-type": "application/json",
            },
            body: JSON.stringify({ count }),
        }
    );
    const data: IResGetCart = await res.json();
    return data
}