const apiUrl = import.meta.env.VITE_API_BASE_URL as string

export interface LoginResponse {
  message: string
  data: string
}

export interface RegisterResponse {
  message: string
  data: string
}

export interface Response {
  message: string
  data: string
}

export interface LoginPayload {
  email: string
  password: string
}

export interface RegisterPayload {
  username: string
  naam: string
  achternaam: string
  geboorte: Date
  city: string
  email: string
  password: string
}

export interface RentalPayload {
  name: string
  description: string
  category: string
  userId: number
  price: number
  deposit: number
  soort: string
  maxRental: number
  itemcat: string[]
  file: File | null
}

export interface SalePayload {
  name: string
  description: string
  category: string
  userId: number
  price: number
  itemcat: string[]
  file: File | null
}

export interface AuctionPayload {
  name: string
  description: string
  category: string
  userId: number
  startPrice: number
  endDate: Date
  itemcat: string[]
  file: File | null
}

export const postLogin = async function (
  payload: LoginPayload,
): Promise<string> {
  const response = await fetch(`${apiUrl}/login/`, {
    method: "POST",
    body: JSON.stringify(payload),
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  })

  if (!response.ok) {
    const errorBody = (await response.json()) as LoginResponse
    throw new Error(errorBody.message)
  }

  const jsonResponse = (await response.json()) as LoginResponse
  console.log("Raw login response:", jsonResponse)
  localStorage.setItem("accessToken", JSON.stringify(jsonResponse))
  const accessToken = localStorage.getItem("accessToken")
  if (accessToken) {
    console.log(JSON.parse(accessToken))
  } else {
    console.warn("No access token found in local storage")
  }
  return jsonResponse.data
}

export const postRegister = function (
  payload: RegisterPayload,
): Promise<string> {
  return fetch(`${apiUrl}/register/`, {
    method: "POST",
    body: JSON.stringify(payload),
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  })
    .then(async (r) => {
      if (!r.ok) {
        const error = (await r.json()) as Partial<RegisterResponse>
        throw new Error(error.message ?? "Unknown error")
      } else return (await r.json()) as RegisterResponse
    })
    .then((r: RegisterResponse) => r.data)
}

export const addRental = function (payload: RentalPayload): Promise<string> {
  return fetch(`${apiUrl}/addrental/`, {
    method: "POST",
    body: JSON.stringify(payload),
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  })
    .then(async (r) => {
      if (!r.ok) {
        const error = (await r.json()) as Partial<Response>
        throw new Error(error.message ?? "Unknown error")
      } else return (await r.json()) as Response
    })
    .then((r: Response) => r.data)
}

export const addSale = function (payload: SalePayload): Promise<string> {
  return fetch(`${apiUrl}/addsale/`, {
    method: "POST",
    body: JSON.stringify(payload),
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  })
    .then(async (r) => {
      if (!r.ok) {
        const error = (await r.json()) as Response
        throw new Error(error.message)
      } else return (await r.json()) as Response
    })
    .then((r: Response) => r.data)
}

export const addAuction = function (payload: AuctionPayload): Promise<string> {
  return fetch(`${apiUrl}/addauction/`, {
    method: "POST",
    body: JSON.stringify(payload),
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  })
    .then(async (r) => {
      if (!r.ok) {
        const error = (await r.json()) as Response
        throw new Error(error.message)
      } else return (await r.json()) as Response
    })
    .then((r: Response) => r.data)
}

//HOMEPAGE:

import { ApiResponse, ErrorResponse, Item } from "./types"

export const getPopularNow = async (): Promise<Item[]> => {
  const response = await fetch(`${apiUrl}/home/popular-now`)
  if (!response.ok) {
    const errorBody = (await response.json()) as ErrorResponse
    throw new Error(errorBody.message || "Failed to fetch Popular Now")
  }
  const data = (await response.json()) as ApiResponse<Item[]>
  return data.data
}

export const getEndingSoon = async (): Promise<Item[]> => {
  const response = await fetch(`${apiUrl}/home/ending-soon`)
  if (!response.ok) {
    const errorBody = (await response.json()) as ErrorResponse
    throw new Error(errorBody.message || "Failed to fetch Ending Soon")
  }
  const data = (await response.json()) as ApiResponse<Item[]>
  return data.data
}

export const getPopularForHire = async (): Promise<Item[]> => {
  const response = await fetch(`${apiUrl}/home/popular-for-hire`)
  if (!response.ok) {
    const errorBody = (await response.json()) as ErrorResponse
    throw new Error(errorBody.message || "Failed to fetch Popular for Hire")
  }
  const data = (await response.json()) as ApiResponse<Item[]>
  return data.data
}
