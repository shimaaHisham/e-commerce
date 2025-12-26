"use client";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";

import { Badge } from "@/components/ui/badge";
import Link from "next/link";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { HeartIcon, Loader, ShoppingCart, UserIcon } from "lucide-react";
import { useContext } from "react";
import { CartContext } from "@/app/context/cartcontext";
import { signOut, useSession } from "next-auth/react";
import { WhishlistContext } from "@/app/context/wishlistcontext";

export default function Navbar() {
  const session = useSession();

  const { isLoading, cartData } = useContext(CartContext);
  const { whishlistData } = useContext(WhishlistContext);

  return (
    <nav className="py-4 w-full bg-[#F8F9FA]">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/">
          <h1 className="sm:text-lg md:text-xl font-bold">Shop Mart</h1>
        </Link>
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link href="/product" className="sm:text-sm md:text-lg md:me-3">
                  Products
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>

          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link
                  href="/category"
                  className="sm:text-sm md:text-lg md:me-3"
                >
                  Category
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>

          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link href="/brand" className="sm:text-sm md:text-lg md:me-3">
                  Brand
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
        <div className="flex gap-3">
          <DropdownMenu>
            <DropdownMenuTrigger className="cursor-pointer">
              <UserIcon />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              {session.status === "authenticated" ? (
                <>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Profile</DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => {
                      signOut({ callbackUrl: "/login" });
                    }}
                  >
                    logout
                  </DropdownMenuItem>
                </>
              ) : (
                <>
                  <Link href={"/login"}>
                    <DropdownMenuItem>Login</DropdownMenuItem>
                  </Link>
                  <Link href={"/register"}>
                    <DropdownMenuItem>register</DropdownMenuItem>
                  </Link>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
          {session.status === "authenticated" ? (
            <>
              <div className="relative">
                <Link href={"/cart"}>
                  <ShoppingCart />
                </Link>
                <Badge className="h-5 min-w-5 absolute -top-3 -end-3 rounded-full px-1 font-mono tabular-nums">
                  {isLoading ? (
                    <Loader className="animate-spin" />
                  ) : (
                    cartData?.numOfCartItems
                  )}
                </Badge>
              </div>
              <div className="relative">
                <Link href={"/wishlist"}>
                  <HeartIcon />
                </Link>
                <Badge className="h-5 min-w-5 absolute -top-3 -end-3 rounded-full px-1 font-mono tabular-nums">
                  {whishlistData?.count}
                </Badge>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </nav>
  );
}
