


"use server";

import { ISignupFailRes, ISignupSuccessRes, ISignupValues } from "@/interface/ISignup";


export async function RegisterAction(values :ISignupValues) {

    const response = await fetch(
        `${process.env.API}/auth/signup`,
        {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(values),
        }
    );

    const data: ISignupSuccessRes | ISignupFailRes = await response.json();
    return data;
}