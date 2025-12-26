
export interface ISignupSuccessRes {
  message: string
  user: User
  token: string
}
export interface ISignupFailRes {
  statusMsg: string
  message: string
}

export interface User {
  name: string
  email: string
  role: string
}
export interface ISignupValues {
  name: string
  email: string
  password: string
  rePassword: string
  phone: string
}