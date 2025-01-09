import { Response } from "../add-item/types.ts"
import { myFetch } from "../utils/my-fetch.ts"
import { AuctionPayload } from "./types.ts"
// import { myFetch } from "../utils/my-fetch.ts"

const apiUrl = import.meta.env.VITE_API_BASE_URL as string

export const getItemCategory = async (payload: number): Promise<string> => {
  const response = await fetch(`${apiUrl}/transactions/item/${payload}`)
  if (!response.ok) {
    const errorBody = (await response.json()) as Response
    throw new Error(errorBody.message)
  }

  const jsonResponse = (await response.json()) as Response
  // console.log("Raw login response:", jsonResponse.data)
  return jsonResponse.data
}

export const AuctionTransaction = async (
  payload: AuctionPayload,
): Promise<string> => {
  const response = await myFetch(`${apiUrl}/transactions/auction/`, {
    method: "POST",
    body: JSON.stringify(payload),
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  })
  if (!response.ok) {
    const errorBody = (await response.json()) as Response
    throw new Error(errorBody.message)
  }

  const jsonResponse = (await response.json()) as Response
  // console.log("Raw login response:", jsonResponse.data)
  return jsonResponse.data
}
