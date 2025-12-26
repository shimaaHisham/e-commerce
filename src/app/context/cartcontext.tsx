"use client";

import { IResGetCart } from "@/interface/IGetCart";
import { createContext, ReactNode, useEffect, useState } from "react";
import { useSession } from "next-auth/react";

type CartContextType = {
  cartData: IResGetCart | null;
  isLoading: boolean;
  getCart: () => Promise<void>;
  setCartData:(data:IResGetCart |  null)=>void
};

export const CartContext = createContext<CartContextType>({
  cartData: null,
  isLoading: false,
  getCart: async () => {},
  setCartData:()=>{}
});

export default function CartContextProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [cartData, setCartData] = useState<IResGetCart | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { status } = useSession();

  async function getCart() {
    try {
      setIsLoading(true);
      const response = await fetch("/api/get-cart");
      const data: IResGetCart = await response.json();
      setCartData(data);
    } catch (error) {
      console.error("Failed to fetch cart", error);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    if (status === "authenticated") {
      getCart();
    } else {
      setCartData(null);
    }
  }, [status]);

  return (
    <CartContext.Provider value={{ cartData, isLoading, getCart ,setCartData}}>
      {children}
    </CartContext.Provider>
  );
}