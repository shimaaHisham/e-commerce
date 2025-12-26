"use server"
import { getUserToken } from "@/app/helpres/getusertoken";


export async function deleteWhishlist(productId: string) {
    const token = await getUserToken()
    const response = await fetch(
        `${process.env.API}/wishlist/${productId}`,
        {
            method: "DELETE",
            headers: {
                token: token!
            },
        }
    );
    const data = await response.json();
    return data
}