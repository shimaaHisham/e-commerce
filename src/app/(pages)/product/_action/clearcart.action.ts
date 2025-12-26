"use server"
import { getUserToken } from "@/app/helpres/getusertoken";
import { IAddToCart } from "@/interface/IAddToCart";


export async function clearCartAction() {
    const token = await getUserToken()
    const response = await fetch(
        `${process.env.API}/cart`,
        {
            method: "DELETE",
            headers: {
                token: token!,
            },
        }
    );
    const data = await response.json();
    return data
}