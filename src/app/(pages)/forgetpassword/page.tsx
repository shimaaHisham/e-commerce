"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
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
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Loader } from "lucide-react";
import { IForgetPassword } from "@/interface/IForgetPassword";
import ForgetPasswordAction from "../product/_action/fogetpassword.action";

const formSchema = z.object({
  email: z
    .string()
    .email({ message: "Enter a valid email" })
    .nonempty({ message: "Email is required" }),
});

export default function ForgetPassword() {
  type forgetPasswordFormType = z.infer<typeof formSchema>;
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState<null | string>(null);
  const router = useRouter();

  const form = useForm<forgetPasswordFormType>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

  async function onSubmit(values: forgetPasswordFormType) {
    setIsLoading(true);
  const data = await ForgetPasswordAction(values)
    if (data.statusMsg === "success") {
      setIsLoading(false);
         localStorage.setItem("resetEmail", values.email);
      router.push("/resetcode");
    } else {
      setIsLoading(false);
      setIsError(data.message.split(" ", 9).join(" "));
    }
  }

  return (
    <div className="flex items-center justify-center my-8">
      <Card className="p-4 w-full max-w-md">
        <h1 className="text-xl font-bold text-center mb-6">Forget Password</h1>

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
            <Button type="submit" className="w-full cursor-pointer" disabled={isLoading}>
              {isLoading && <Loader className="animate-spin mr-2 h-4 w-4" />}
              Submit
            </Button>
          </form>
          <p className="text-red-500 text-center"> {isError} </p>
        </Form>
      </Card>
    </div>
  );
}
