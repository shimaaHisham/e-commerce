"use client";
import { AddToCartAction } from "@/app/(pages)/product/_action/addtocart.action";
import { CartContext } from "@/app/context/cartcontext";
import { HeartIcon, Loader, ShoppingCart } from "lucide-react";
import { useContext, useState } from "react";
import toast from "react-hot-toast";
import { Button } from "../ui/button";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { AddToWhishlistAction } from "@/app/(pages)/product/_action/addtowhishlist.action";
import { WhishlistContext } from "@/app/context/wishlistcontext";
import { deleteWhishlist } from "@/app/(pages)/product/_action/deletewhishlist.action";

export default function AddToCart({ productId }: { productId: string }) {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const { getCart } = useContext(CartContext);
  const { getWhishlist, whishlistData} =
    useContext(WhishlistContext);
  const inWhishlist = whishlistData?.data?.find(
    (item) => item._id === productId
  );
  const session = useSession();
  const router = useRouter();

  async function addProductToCart() {
    if (session.status === "authenticated") {
      setIsLoading(true);
      const data = await AddToCartAction(productId);
      setIsLoading(false);
      toast.success("Product added successfully to your cart");
      getCart();
    } else {
      router.push("/login");
    }
  }

  async function addProductToWhishlist() {
    if (session.status === "authenticated") {
      const data = await AddToWhishlistAction(productId);
      toast.success("Product added successfully to your whishlist");
      getWhishlist();
    } else {
      router.push("/login");
    }
  }

  async function toggleWishlist() {
    if (session.status !== "authenticated") {
      router.push("/login");
      return;
    }
    if (inWhishlist) {
      await deleteWhishlist(productId);
      toast.success("Removed from wishlist");
    } else {
      await AddToWhishlistAction(productId);
      toast.success("Added to wishlist");
    }
    getWhishlist();
  }

  return (
    <>
      <Button className="grow me-2 cursor-pointer" onClick={addProductToCart}>
        {isLoading ? <Loader className="animate-spin" /> : <ShoppingCart />} Add
        To Cart
      </Button>
      <HeartIcon
        onClick={toggleWishlist}
        className={`cursor-pointer transition-colors ${
          inWhishlist ? "fill-black text-black" : "text-gray-400"
        }`}
      />
    </>
  );
}
