export interface ISuccessResetPass {
  token: string
}
export interface IFailResetPass {
  statusMsg: string
  message: string
}

export interface IResetPassVlues {
  email: string
  newPassword: string
}