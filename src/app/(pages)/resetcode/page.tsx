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
import {
  IFialResResetCode,
  ISuccessResResetCode,
} from "@/interface/IResetCode";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import ResetCodeAction from "../product/_action/resetcode.action";

const formSchema = z.object({
  resetCode: z.string().length(6, { message: "Code must be 6 characters" }),
});

export default function ResetCode() {
  type ResetCodeFormType = z.infer<typeof formSchema>;

  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState<string | null>(null);
  const router = useRouter();

  const form = useForm<ResetCodeFormType>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      resetCode: "",
    },
  });

  async function onSubmit(values: ResetCodeFormType) {
    setIsLoading(true);
    setIsError(null);

    const data = await ResetCodeAction(values);

    if ("status" in data && data.status === "Success") {
      router.push("/resetpassword");
    } else {
      setIsError("message" in data ? data.message : "Invalid reset code");
    }

    setIsLoading(false);
  }

  return (
    <div className="flex items-center justify-center my-8">
      <Card className="p-4 w-full max-w-md">
        <h1 className="text-xl font-bold text-center mb-6">
          Verify Reset Code
        </h1>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="resetCode"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Reset Code</FormLabel>
                  <FormControl>
                    <Input {...field} maxLength={6} />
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
              Verify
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
