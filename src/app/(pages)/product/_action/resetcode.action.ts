


"use server"
import { IForgetPassword, IForgetValues } from "@/interface/IForgetPassword";
import { IFialResResetCode, IResetCodeValues, ISuccessResResetCode } from "@/interface/IResetCode";
export default async function ResetCodeAction(values: IResetCodeValues) {
    const response = await fetch(
      `${process.env.API}/auth/verifyResetCode`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(values),
      }
    );

    const data: IFialResResetCode | ISuccessResResetCode =
      await response.json();
      return data
}