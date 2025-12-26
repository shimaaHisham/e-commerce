
"use server"
import { IForgetPassword, IForgetValues } from "@/interface/IForgetPassword";
export default async function ForgetPasswordAction(values: IForgetValues) {
    const response = await fetch(
        `${process.env.API}/auth/forgotPasswords`,
        {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(values),
        }
    );
    const data: IForgetPassword = await response.json();
    return data
}