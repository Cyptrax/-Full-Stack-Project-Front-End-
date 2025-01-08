// import { getAccessToken } from "./utils/auth.ts"
// import { JWTResponse } from "./types.ts"

// import { myFetch } from "./utils/my-fetch.ts"

const apiUrl = import.meta.env.VITE_API_BASE_URL as string

export interface LoginResponse {
  accessToken: string
}

export interface LoginError {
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
    const errorBody = (await response.json()) as LoginError
    throw new Error(errorBody.message)
  }

  const jsonResponse = (await response.json()) as LoginResponse
  // console.log("Raw login response:", jsonResponse)
  // localStorage.setItem("accessToken", JSON.stringify(jsonResponse.data))
  // setAccessToken({ accessToken: jsonResponse.data })
  return JSON.stringify(jsonResponse.accessToken)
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
