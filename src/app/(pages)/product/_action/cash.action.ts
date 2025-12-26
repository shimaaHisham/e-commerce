"use server";
import { getUserToken } from "@/app/helpres/getusertoken";
import { ICashRes } from "@/interface/ICah";
import { IResVisa } from "@/interface/IVisa";

export async function cashAction(
    cartId: string,
    shippingAddress: {
        city?: string;
        details?: string;
        phone?: string;
    }
) {
    const token = await getUserToken();

    const res = await fetch(
        `${process.env.API}/orders/${cartId}`,
        {
            method: "POST",
            headers: {
                token: token!,
                "content-type": "application/json",
            },
            body: JSON.stringify({ shippingAddress }),
        }
    );

    const data: ICashRes = await res.json();
    return data;
}