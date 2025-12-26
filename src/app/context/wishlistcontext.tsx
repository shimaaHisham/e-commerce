"use client";

import { IGetWhishList } from "@/interface/IGetWhishlist";
import { createContext, ReactNode, useEffect, useState } from "react";
import { useSession } from "next-auth/react";

type WishlistContextType = {
  whishlistData: IGetWhishList | null;
  isLoading: boolean;
  getWhishlist: () => Promise<void>;
};

export const WhishlistContext = createContext<WishlistContextType>({
  whishlistData: null,
  isLoading: false,
  getWhishlist: async () => {},
});

export default function WhishlistProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [whishlistData, setWhishlistData] = useState<IGetWhishList | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { status } = useSession();

  async function getWhishlist() {
    try {
      setIsLoading(true);
      const response = await fetch("/api/get-whishlist");
      const data: IGetWhishList = await response.json();
      setWhishlistData(data);
    } catch (error) {
      console.error("Failed to fetch wishlist", error);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    if (status === "authenticated") {
      getWhishlist();
    } else {
      setWhishlistData(null);
    }
  }, [status]);

  return (
    <WhishlistContext.Provider
      value={{ whishlistData, isLoading, getWhishlist }}
    >
      {children}
    </WhishlistContext.Provider>
  );
}