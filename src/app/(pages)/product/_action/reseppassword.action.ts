"use server"
import { IForgetPassword, IForgetValues } from "@/interface/IForgetPassword";
import { IFialResResetCode, IResetCodeValues, ISuccessResResetCode } from "@/interface/IResetCode";
import { IFailResetPass, IResetPassVlues, ISuccessResetPass } from "@/interface/IResetPassword";
export default async function ResetPasswordAction(values: IResetPassVlues) {
       const response = await fetch(
         `${process.env.API}/auth/resetPassword`,
         {
           method: "PUT",
           headers: { "content-type": "application/json" },
           body: JSON.stringify(values),
         }
       );
   
       const data: ISuccessResetPass | IFailResetPass = await response.json();
      return data
}