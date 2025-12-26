"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Loader } from "lucide-react";

const formSchema = z.object({
  email: z
    .string()
    .email({ message: "Enter a valid email" })
    .nonempty({ message: "Email is required" }),

  password: z
    .string()
    .regex(/^\w{6,}$/, {
      message: "Password must be at least 6 characters",
    })
    .nonempty({
      message: "Password is required",
    }),
});

export default function Login() {
  type LoginFormType = z.infer<typeof formSchema>;

  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<LoginFormType>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: LoginFormType) {
    setIsLoading(true);

    await signIn("credentials", {
      email: values.email,
      password: values.password,
      callbackUrl: "/product",
      redirect: true,
    });

    setIsLoading(false);
  }

  return (
    <div className="flex items-center justify-center my-8">
      <Card className="p-4 w-full max-w-md">
        <h1 className="text-xl font-bold text-center mb-6">
          Login Now
        </h1>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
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
                      autoComplete="current-password"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <p className="text-sm text-center text-blue-500">
              <Link href="/forgetpassword">Forgot your password?</Link>
            </p>

            <Button
              type="submit"
              className="w-full cursor-pointer"
              disabled={isLoading}
            >
              {isLoading && (
                <Loader className="animate-spin mr-2 h-4 w-4" />
              )}
              Login
            </Button>

            {searchParams.get("error") && (
              <p className="text-red-500 text-center text-sm">
                {searchParams.get("error")}
              </p>
            )}
          </form>
        </Form>

        <p className="text-sm text-center mt-4">
          Don`t have an account?
          <Link href="/register" className="text-blue-600 underline">
            Register
          </Link>
        </p>
      </Card>
    </div>
  );
}