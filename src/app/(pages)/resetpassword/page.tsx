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
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ISuccessResetPass, IFailResetPass } from "@/interface/IResetPassword";
import ResetPasswordAction from "../product/_action/reseppassword.action";

const formSchema = z.object({
  email: z.string().email(),
  newPassword: z
    .string()
    .regex(/^\w{6,}$/, {
      message: "Password must be at least 6 characters",
    })
    .nonempty({
      message: "Password is required",
    }),
});

export default function ResetPassword() {
  type ResetPasswordFormType = z.infer<typeof formSchema>;

  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState<string | null>(null);
  const router = useRouter();

  const form = useForm<ResetPasswordFormType>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      newPassword: "",
    },
  });

  useEffect(() => {
    const savedEmail = localStorage.getItem("resetEmail");
    if (!savedEmail) {
      router.push("/forgetpassword");
      return;
    }
    form.setValue("email", savedEmail);
  }, [form, router]);

  async function onSubmit(values: ResetPasswordFormType) {
    setIsLoading(true);
    setIsError(null);

    const data = await ResetPasswordAction(values)

    if ("token" in data) {
      localStorage.removeItem("resetEmail");
      router.push("/login");
    } else {
      setIsError(data.message);
    }

    setIsLoading(false);
  }

  return (
    <div className="flex items-center justify-center my-8">
      <Card className="p-4 w-full max-w-md">
        <h1 className="text-xl font-bold text-center mb-6">Reset Password</h1>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      readOnly
                      className="bg-gray-100 cursor-not-allowed"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="newPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>New Password</FormLabel>
                  <FormControl>
                    <Input {...field} type="password" />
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
              Reset Password
            </Button>
          </form>

          {isError && (
            <p className="text-red-500 text-center mt-3">{isError}</p>
          )}
        </Form>
      </Card>
    </div>
  );
}
