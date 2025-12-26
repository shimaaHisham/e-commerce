"use client";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { useRef, useState } from "react";
import { checkoutAction } from "@/app/(pages)/product/_action/checkout.action";
import { cashAction } from "@/app/(pages)/product/_action/cash.action";
import toast from "react-hot-toast";

export default function Checkout({ cartId }: { cartId: string }) {
  const cityInput = useRef<HTMLInputElement | null>(null);
  const detailsInput = useRef<HTMLInputElement | null>(null);
  const phoneInput = useRef<HTMLInputElement | null>(null);

  const phoneRegex = /^01[0125][0-9]{8}$/;

  const [errors, setErrors] = useState({
    city: "",
    details: "",
    phone: "",
  });

  function validateAddress() {
    const shippingAddress = {
      city: cityInput.current?.value.trim() || "",
      details: detailsInput.current?.value.trim() || "",
      phone: phoneInput.current?.value.trim() || "",
    };

    const newErrors = {
      city: shippingAddress.city ? "" : "City is required",
      details: shippingAddress.details ? "" : "Details are required",
      phone: !shippingAddress.phone
        ? "Phone is required"
        : !phoneRegex.test(shippingAddress.phone)
        ? "Enter a valid Egyptian phone number"
        : "",
    };

    setErrors(newErrors);

    const hasError = Object.values(newErrors).some(Boolean);
    if (hasError) return null;

    return shippingAddress;
  }

  async function visa() {
    const address = validateAddress();
    if (!address) return;

    const data = await checkoutAction(cartId, address);

    if (data.status === "success") {
      window.location.href = data.session.url;
    }
  }

  async function cash() {
    const address = validateAddress();
    if (!address) return;

    const data = await cashAction(cartId, address);

    if (data.status === "success") {
      toast.success("Order placed successfully");
      window.location.href = '/allorders'
    }
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="w-full cursor-pointer">
          Proceed To Checkout
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Address</DialogTitle>
          <DialogDescription>
            Add a shipping address for your deliveries
          </DialogDescription>
        </DialogHeader>

        <div className="mb-3">
          <Label htmlFor="city" className="block mb-2">
            City
          </Label>
          <Input id="city" ref={cityInput} />
          {errors.city && (
            <p className="text-red-500 text-sm mt-1">{errors.city}</p>
          )}
        </div>

        <div className="mb-3">
          <Label htmlFor="details" className="block mb-2">
            Details
          </Label>
          <Input id="details" ref={detailsInput} />
          {errors.details && (
            <p className="text-red-500 text-sm mt-1">{errors.details}</p>
          )}
        </div>

        <div className="mb-3">
          <Label htmlFor="phone" className="block mb-2">
            Phone
          </Label>
          <Input
            id="phone"
            ref={phoneInput}
            type="tel"
            inputMode="numeric"
            placeholder="01XXXXXXXXX"
          />
          {errors.phone && (
            <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
          )}
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline" className="cursor-pointer">
              Cancel
            </Button>
          </DialogClose>

          <Button type="button" onClick={visa} className="cursor-pointer">
            Visa
          </Button>

          <Button type="button" onClick={cash} className="cursor-pointer">
            Cash
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}