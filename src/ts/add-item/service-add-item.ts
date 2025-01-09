import { myFetch } from "../utils/my-fetch.ts"
const apiUrl = import.meta.env.VITE_API_BASE_URL as string

import {
  AuctionPayload,
  RentalPayload,
  SalePayload,
  Response,
} from "./types.ts"

export const addRental = async (payload: RentalPayload): Promise<string> => {
  const response = await myFetch(`${apiUrl}/addrental/`, {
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
  console.log("Raw login response:", jsonResponse)
  return jsonResponse.data
}

export const addSale = async (payload: SalePayload): Promise<string> => {
  const response = await myFetch(`${apiUrl}/addsale/`, {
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
  console.log("Raw login response:", jsonResponse)
  return jsonResponse.data
}

export const addAuction = async (payload: AuctionPayload): Promise<string> => {
  const response = await myFetch(`${apiUrl}/addauction/`, {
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
  console.log("Raw login response:", jsonResponse)
  return jsonResponse.data
}

export const getCategories = async (): Promise<string[]> => {
  const response = await myFetch(`${apiUrl}/categories/`)
  if (!response.ok) {
    const errorBody = (await response.json()) as Response
    throw new Error(errorBody.message)
  }

  const jsonResponse = (await response.json()) as Response
  console.log("Raw login response:", jsonResponse)
  return Array.isArray(jsonResponse.data) ? (jsonResponse.data as string[]) : []
}
