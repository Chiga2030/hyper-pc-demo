export interface Product {
  id: number
  description: string
  image: string
  name: string
}


export interface SearchParams {
  page?: string;
  per_page?: string;
}
