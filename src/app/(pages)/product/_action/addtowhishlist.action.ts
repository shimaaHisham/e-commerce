"use server"
import { getUserToken } from "@/app/helpres/getusertoken";
import { IAddToWhishlist } from "@/interface/IAddTOWhishlist";


export async function AddToWhishlistAction(productId: string) {
    const token = await getUserToken()
    const response = await fetch(
        `${process.env.API}/wishlist`,
        {
            method: "POST",
            headers: {
                token: token!,
                "content-type": "application/json",
            },
            body: JSON.stringify({ productId }),
        }
    );
    const data: { data: IAddToWhishlist } = await response.json();
    return data
}