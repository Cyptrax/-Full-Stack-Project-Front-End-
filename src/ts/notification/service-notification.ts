import { myFetch } from "../utils/my-fetch.ts"
import { Response } from "../add-item/types.ts"
const apiUrl = import.meta.env.VITE_API_BASE_URL as string

export const GetNotification = async (): Promise<string[]> => {
  const response = await myFetch(`${apiUrl}/notifications/`)
  if (!response.ok) {
    const errorBody = (await response.json()) as Response
    throw new Error(errorBody.message)
  }

  const jsonResponse = (await response.json()) as Response
  console.log("Raw login response:", jsonResponse)
  return Array.isArray(jsonResponse.data) ? (jsonResponse.data as string[]) : []
}

export const DeteleNotification = async (id: number): Promise<string[]> => {
  const response = await myFetch(`${apiUrl}/notifications/${id}`, {
    method: "DELETE",
  })
  if (!response.ok) {
    const errorBody = (await response.json()) as Response
    throw new Error(errorBody.message)
  }

  const jsonResponse = (await response.json()) as Response
  console.log("Raw login response:", jsonResponse)
  return Array.isArray(jsonResponse.data) ? (jsonResponse.data as string[]) : []
}
