// Filename: product-api.ts
// import { RegisterResponse, RentalPayload } from "../service.ts"

// const apiUrl = import.meta.env.VITE_API_BASE_URL as string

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

// export const PostItemTest = async (payload: RentalPayload): Promise<string> => {
//   const response = await myFetch(`${apiUrl}/addrental/`, {
//     method: "POST",
//     body: JSON.stringify(payload),
//     headers: {
//       "Content-type": "application/json; charset=UTF-8",
//     },
//   })
//   if (!response.ok) {
//     const errorBody = (await response.json()) as RegisterResponse
//     throw new Error(errorBody.message)
//   }
//
//   const jsonResponse = (await response.json()) as RegisterResponse
//   console.log("Raw login response:", jsonResponse)
//   return jsonResponse.data
// }
