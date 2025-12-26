"use server";
import { getUserToken } from "@/app/helpres/getusertoken";
import { IResVisa } from "@/interface/IVisa";

export async function checkoutAction(
  cartId: string,
  shippingAddress: {
    city?: string;
    details?: string;
    phone?: string;
  }
) {
  const token = await getUserToken();

  const res = await fetch(
    `${process.env.API}/orders/checkout-session/${cartId}?url=http://localhost:3000`,
    {
      method: "POST",
      headers: {
        token: token!,
        "content-type": "application/json",
      },
      body: JSON.stringify({ shippingAddress }),
    }
  );

  const data: IResVisa = await res.json();
  return data;
}