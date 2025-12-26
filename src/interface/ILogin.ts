export interface ISuccessLoginRes {
  message: string
  user: UserResponse
  token: string
}

export interface UserResponse {
  name: string
  email: string
  role: string
}

export interface IFailLoginResponse{
  statusMsg: string
  message: string
}
