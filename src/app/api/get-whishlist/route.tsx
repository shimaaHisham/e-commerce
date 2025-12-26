import { getUserToken } from "@/app/helpres/getusertoken";
import { NextResponse } from "next/server";

export async function GET() {
    const token = await getUserToken()
  const response = await fetch(`${process.env.API}/wishlist`, {
    method: "GET",
    headers: {
      token:token!
    },
  });
  const data = await response.json();
  return NextResponse.json(data)
}
