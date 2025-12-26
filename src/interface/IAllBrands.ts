

export interface IResAllBrands {
  results: number
  metadata: Metadata
  data: IAllBrands[]
}

export interface Metadata {
  currentPage: number
  numberOfPages: number
  limit: number
  nextPage: number
}

export interface IAllBrands {
  _id: string
  name: string
  slug: string
  image: string
  createdAt: string
  updatedAt: string
}
