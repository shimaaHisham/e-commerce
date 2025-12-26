import CredentialsProvider from "next-auth/providers/credentials"
import { IFailLoginResponse, ISuccessLoginRes } from "@/interface"
import { AuthOptions } from "next-auth"




export const authOptions:AuthOptions= {
    providers: [
        CredentialsProvider({
            name: 'Credentials',
            credentials: {
                email: {},
                password: {}
            },
            authorize: async (credentials) => {
                const response = await fetch(`https://ecommerce.routemisr.com/api/v1/auth/signin`, {
                    method: "POST",
                    headers: { 'content-type': "application/json" },
                    body: JSON.stringify({
                        email: credentials?.email,
                        password: credentials?.password,
                    })
                })
                const payload: ISuccessLoginRes | IFailLoginResponse = await response.json()
                if ('token' in payload) {
                    return {
                        id: payload.user.email,
                        user: payload.user,
                        token: payload.token
                    }
                }
                else {
                    throw new Error(payload.message)
                }
            }
        })
    ],
    callbacks: {
        jwt: ({ token, user }) => {
            if (user) {
                token.user = user.user;
                token.token = user.token
            }
            return token
        },
        session: ({ session, token }) => {
            session.user = token.user
            return session
        }
    },
    pages:{
        signIn:"/login",
        error:"/login"
    },
    secret:process.env.AUTH_SECRET
}














   