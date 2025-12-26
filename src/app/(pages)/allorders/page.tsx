"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AllOrders() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-bold">Payment Successful 🎉</h1>
      <p className="text-gray-600">Your order has been placed successfully</p>

      <div className="flex gap-3">
      
        <Link href="/product">
          <Button className="cursor-pointer"> Continue Shopping</Button>
        </Link>
      </div>
    </div>
  );
}