import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <main className="flex flex-col items-center justify-center text-center w-full max-w-3xl py-32 px-6 bg-whit">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Welcome To Shop Mart
        </h1>
        <p className="text-gray-700 dark:text-gray-300 text-lg md:text-xl mb-8">
          Discover the latest technology, fashion, and lifestyle products. Enjoy
          exclusive deals, top-rated brands, and fast delivery right to your
          door. Shop with confidence and stay ahead with the newest trends.
        </p>
        <div className="flex gap-4 flex-wrap justify-center">
          <Button>
            <Link href={"/product"}>Shop Now</Link>
          </Button>
          <Button variant={"outline"} className="border-2 border-black">
            <Link href={"/category"}>Browse Category</Link>
          </Button>
        </div>
      </main>
    </div>
  );
}
