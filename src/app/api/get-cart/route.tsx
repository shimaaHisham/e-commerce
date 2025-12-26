import { getUserToken } from "@/app/helpres/getusertoken";
import { IResGetCart } from "@/interface/IGetCart";
import { NextResponse } from "next/server";

export async function GET() {
    const token = await getUserToken()
  
  const response = await fetch(`${process.env.API}/cart`, {
    method: "GET",
    headers: {
      token:token!
    },
  });
  const data: IResGetCart = await response.json();
  return NextResponse.json(data)
}
