"use client";
import { CartContext } from "@/app/context/cartcontext";
import { getUserToken } from "@/app/helpres/getusertoken";
import Loading from "@/app/loading";
import Checkout from "@/components/checkout/checkout";
import Shippingcart from "@/components/shippingcart/shippingcart";
import { Button } from "@/components/ui/button";
import { Trash } from "lucide-react";
import Link from "next/link";
import { useContext } from "react";
import { clearCartAction } from "../product/_action/clearcart.action";

export default function Cart() {
  const { getCart, cartData, isLoading} =
    useContext(CartContext);

  async function clearUserCart() {
    const data = await clearCartAction();
    await getCart();
  }

  if (isLoading) {
    return <Loading />;
  }

  return (
    <>
      {cartData?.numOfCartItems === 0 ? (
        <div className="min-h-screen flex flex-col items-center justify-center">
          <p className="text-2xl font-bold mb-4">Your cart is empty</p>
          <Link href="/product">
            <Button className="cursor-pointer">Continue Shopping</Button>
          </Link>
        </div>
      ) : (
        <div className="flex flex-col md:flex-row w-full min-h-screen px-6 md:px-14 py-7 gap-6 bg-gray-50 my-5">
          <div className="w-full md:w-2/3 flex flex-col gap-2">
            <p className="text-2xl font-bold leading-none">Shopping Cart</p>
            <p className="text-[18px] text-gray-400 leading-none">
              {cartData?.numOfCartItems} items in your cart
            </p>

            {cartData?.data.products.map((item) => (
              <Shippingcart
                count={item.count}
                key={item._id}
                imageSrc={item.product.imageCover}
                title={item.product.title}
                brandName={item.product.brand.name}
                productId={item.product._id}
                categoryName={item.product.category.name}
                price={item.price}
              />
            ))}
          </div>

          <div className="w-full md:w-1/3 flex flex-col gap-4">
            <div className="flex flex-col p-4 gap-4 bg-white shadow-md rounded-md">
              <p className="text-[20px] font-bold">Order Summary</p>

              <div className="flex justify-between">
                <span className="text-gray-400">
                  Subtotal: {cartData?.numOfCartItems} items
                </span>
                <span className="font-bold">
                  {cartData?.data.totalCartPrice} EGP
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-400">Shipping</span>
                <span className="font-bold text-green-700">Free</span>
              </div>

              <div className="flex justify-between">
                <span className="font-bold">Total</span>
                <span className="font-bold">
                  {cartData?.data.totalCartPrice} EGP
                </span>
              </div>

              <div className="flex flex-col gap-2 mt-4">
                <Checkout cartId={cartData?.cartId!} />
                <Link href="/product">
                  <Button className="w-full cursor-pointer">
                    Continue Shopping
                  </Button>
                </Link>
              </div>

              <button
                onClick={clearUserCart}
                className="flex justify-end gap-2 mt-2 items-center cursor-pointer text-red-700 font-bold"
              >
                <Trash className="w-5 h-5" />
                <span>Clear Cart</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
