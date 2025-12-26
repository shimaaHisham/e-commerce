"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { ISignupFailRes, ISignupSuccessRes } from "@/interface/ISignup";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { z } from "zod";
import { RegisterAction } from "../product/_action/register.action";

const formSchema = z
  .object({
    name: z
      .string()
      .min(3, { message: "Username must be at least 3 characters." })
      .max(20, { message: "Username must be at most 20 characters." })
      .nonempty({ message: "Name is required." }),

    email: z
      .string()
      .email({ message: "Enter a valid email" })
      .nonempty({ message: "Email is required." }),

    password: z.string().regex(/^\w{6,}$/, {
      message: "Password must be at least 6 characters",
    }),

    rePassword: z.string(),

    phone: z.string().regex(/^01[0125][0-9]{8}$/, {
      message: "Enter a valid Egyptian phone number",
    }),
  })
  .refine((data) => data.password === data.rePassword, {
    message: "Passwords don’t match",
    path: ["rePassword"],
  });

export default function Register() {
  type RegisterFormSchema = z.infer<typeof formSchema>;

  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState<string | null>(null);
  const router = useRouter();

  const form = useForm<RegisterFormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },
  });

  async function onSubmit(values: RegisterFormSchema) {
    setIsLoading(true);
    setIsError(null);
    const data = await RegisterAction(values);
    if (data.message === "success") {
      toast.success("Account created successfully");
      router.push("/login");
    } else {
      setIsError(data.message);
    }

    setIsLoading(false);
  }

  return (
    <div className="flex items-center justify-center my-8">
      <Card className="p-6 w-full max-w-md">
        <h1 className="text-xl font-bold text-center mb-6">Create Account</h1>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input {...field} autoComplete="name" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input {...field} autoComplete="email" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      type="password"
                      autoComplete="new-password"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="rePassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Confirm Password</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      type="password"
                      autoComplete="new-password"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      placeholder="01xxxxxxxxx"
                      autoComplete="tel"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="w-full cursor-pointer"
              disabled={isLoading}
            >
              {isLoading && <Loader className="animate-spin mr-2 h-4 w-4" />}
              Create Account
            </Button>

            {isError && (
              <p className="text-sm text-center text-red-500">{isError}</p>
            )}
          </form>
        </Form>

        <p className="text-sm text-center mt-4">
          Already have an account?
          <Link href="/login" className="text-blue-600 underline">
            Login
          </Link>
        </p>
      </Card>
    </div>
  );
}
