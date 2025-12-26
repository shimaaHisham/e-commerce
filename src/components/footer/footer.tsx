import { LocateIcon, LocationEditIcon, Mail, PhoneCall } from "lucide-react";
import MyLocationIcon from "../mylocationicon/mylocationicon";

export default function Footer() {
  return (
    <footer className="py-12 w-full bg-[#F8F9FA]">
      <div className="container mx-auto px-6 grid gap-8  sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <h1 className="sm:text-lg md:text-xl font-bold text-black mb-3">
            Shop Mart
          </h1>
          <p className="text-sm text-gray-500 mb-5 max-w-md">
            Smart shopping platform offering premium products, fast delivery,
            and trusted service.
          </p>
          <ul className="space-y-3 text-sm text-gray-500">
            <li className="flex items-center gap-3">
              <MyLocationIcon />
              <span>Cairo, Egypt</span>
            </li>

            <li className="flex items-center gap-3 ">
              <PhoneCall />
              <span>+20 123 456 789</span>
            </li>

            <li className="flex items-center gap-3 ">
              <Mail />
              <span>support@shopmart.com</span>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-black font-bold sm:text-lg md:text-xl mb-4">
            Shop
          </h2>
          <ul className="space-y-2 text-sm text-gray-500">
            <li className="capitalize">electronic</li>
            <li className="capitalize">fashion</li>
            <li className="capitalize">home & gardes</li>
            <li className="capitalize">sports</li>
            <li className="capitalize">deals</li>
          </ul>
        </div>

        <div>
          <h2 className="text-black font-bold sm:text-lg md:text-xl mb-4">
            Customer Service
          </h2>
          <ul className="space-y-2 text-sm text-gray-500">
            <li className="capitalize">Help Center</li>
            <li className="capitalize">Returns</li>
            <li className="capitalize">Shipping</li>
            <li className="capitalize">track your order</li>
            <li className="capitalize">contact us</li>
          </ul>
        </div>

        <div>
          <h2 className="text-black font-bold sm:text-lg md:text-xl mb-4">
            About
          </h2>
          <ul className="space-y-2 text-sm text-gray-500">
            <li className="capitalize">Help Center</li>
            <li className="capitalize">Returns</li>
            <li className="capitalize">Shipping</li>
            <li className="capitalize">track your order</li>
            <li className="capitalize">contact us</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
