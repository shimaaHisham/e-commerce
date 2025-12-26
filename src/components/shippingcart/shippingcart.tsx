"use client";
import { clearCartAction } from "@/app/(pages)/product/_action/clearcart.action";
import { deleteCartAction } from "@/app/(pages)/product/_action/deletecart.actuin";
import { updateCartAction } from "@/app/(pages)/product/_action/updatecartquantity";
import { CartContext } from "@/app/context/cartcontext";
import { IResGetCart } from "@/interface/IGetCart";
import { Loader, Trash } from "lucide-react";
import Image from "next/image";
import { useContext, useState } from "react";
import toast from "react-hot-toast";

export default function Shippingcart({
  imageSrc,
  title,
  brandName,
  categoryName,
  price,
  count,
  productId,
}: {
  imageSrc: string;
  title: string;
  brandName: string;
  categoryName: string;
  price: number;
  count: number;
  productId: string;
}) {
  const { getCart, setCartData } = useContext(CartContext);
  const [isId, setIsId] = useState<null | string>(null);
  const [isUpdatenig, setIsUpdatenig] = useState<boolean>(false);

  async function deleteCartItem(productId: string) {
    setIsId(productId);
    const data = await deleteCartAction(productId);
    setCartData(data);
    setIsId(null);
  }

  async function updateQuantity(productId: string, count: string) {
    setIsUpdatenig(true);
    const data = await updateCartAction({count , productId});
    if (data.status === "success") {
      setCartData(data);
      toast.success("quntatity updating successfully");
      setIsUpdatenig(false);
    }
  }

  return (
    <>
      <div className="flex flex-col p-4 gap-4 bg-white shadow-md rounded-md">
        <div className="flex gap-4 items-start">
          <div className="w-36 h-36 shrink-0">
            <Image height={100} width={100} src={imageSrc} alt={title} />
          </div>
          <div className="flex flex-col justify-between flex-1">
            <div className="flex justify-between">
              <div>
                <p className="text-sm text-gray-600"> {brandName} </p>
                <p className="text-lg font-semibold text-gray-800">{title}</p>
                <p className="text-sm text-gray-600">{categoryName}</p>
              </div>
              <div className="text-xl font-bold text-gray-900">{price} EGP</div>
            </div>
            <div className="flex justify-between items-center mt-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    updateQuantity(productId, (count + 1).toString())
                  }
                  className="cursor-pointer px-2 py-1 bg-gray-200 rounded"
                >
                  +
                </button>
                {isUpdatenig ? (
                  <Loader className="animate-spin" />
                ) : (
                  <p> {count} </p>
                )}
                <button
                  disabled={count == 1}
                  onClick={() =>
                    updateQuantity(productId, (count - 1).toString())
                  }
                  className="cursor-pointer px-3 py-1 bg-gray-200 rounded disabled:cursor-not-allowed"
                >
                  -
                </button>
              </div>
              <button
                onClick={() => deleteCartItem(productId)}
                className="flex gap-1 items-center cursor-pointer text-red-600 font-bold"
              >
                {isId === productId ? (
                  <Loader className="animate-spin" />
                ) : (
                  <Trash className="w-4 h-4" />
                )}
                Remove
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
