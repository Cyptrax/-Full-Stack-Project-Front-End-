// Filename: product-api.ts

import { Product } from "../types"
import { myFetch } from "../utils/my-fetch.ts"

export const getProtected = async (): Promise<Product[]> => {
  const response = await myFetch(
    `${import.meta.env.VITE_API_BASE_URL}/protected`,
  )
  if (!response.ok) {
    throw new Error(response.statusText)
  }
  const data = (await response.json()) as { products: Product[] }
  return data.products
}