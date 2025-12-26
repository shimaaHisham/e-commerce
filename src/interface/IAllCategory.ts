export interface IResAllCategory{
  results: number
  metadata: Metadata
  data: IAllCategory[]
}

export interface Metadata {
  currentPage: number
  numberOfPages: number
  limit: number
}

export interface IAllCategory {
  _id: string
  name: string
  slug: string
  image: string
  createdAt: string
  updatedAt: string
}
