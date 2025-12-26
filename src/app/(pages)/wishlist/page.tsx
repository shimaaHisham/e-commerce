"use client";

import { WhishlistContext } from "@/app/context/wishlistcontext";
import { useContext } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Trash2 } from "lucide-react";
import { AddToCartAction } from "@/app/(pages)/product/_action/addtocart.action";
import { deleteWhishlist } from "@/app/(pages)/product/_action/deletewhishlist.action";
import toast from "react-hot-toast";
import { CartContext } from "@/app/context/cartcontext";

export default function WishlistPage() {
  const { getCart } = useContext(CartContext);
  const { whishlistData, getWhishlist } = useContext(WhishlistContext);

  async function removeItem(productId: string) {
    await deleteWhishlist(productId);
    toast.success("Removed from wishlist");
    getWhishlist();
  }

async function addToCart(productId: string) {
  await AddToCartAction(productId);
  toast.success("Added to cart");
  getCart();
}

  if (!whishlistData?.data?.length) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh]">
        <h2 className="text-2xl font-semibold mb-2">Your wishlist is empty 💔</h2>
        <p className="text-gray-500">Start adding products you love</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-8">My Wishlist ❤️</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {whishlistData.data.map((item) => (
          <div
            key={item._id}
            className="border rounded-xl p-4 flex flex-col hover:shadow-md transition"
          >
            <div className="relative w-full h-48 mb-4">
              <Image
                src={item.imageCover}
                alt={item.title}
                fill
                className="object-contain"
              />
            </div>

            <h3 className="font-semibold mb-1 line-clamp-1">
              {item.title}
            </h3>

            <p className="text-green-600 font-bold mb-3">
              {item.price} EGP
            </p>

            <div className="mt-auto flex gap-2">
              <Button
                className="flex-1 cursor-pointer"
                onClick={() => addToCart(item._id)}
              >
                <ShoppingCart className="me-2" size={16} />
                Add to Cart
              </Button>

              <Button
                variant="outline"
                className="cursor-pointer"
                onClick={() => removeItem(item._id)}
              >
                <Trash2 size={16} className="text-red-500" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}