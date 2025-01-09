import { LoginPayload, postLogin, RegisterResponse } from "../service.ts"
import { DecodedToken, JWTResponse, RefreshTokenPayload, Role } from "../types"
import { jwtDecode } from "jwt-decode"
const apiUrl = import.meta.env.VITE_API_BASE_URL as string

//
// // Save the received access token to local storage.
export const setAccessToken = (data: JWTResponse): void => {
  localStorage.setItem("accessToken", data.accessToken)
  console.log(getAccessToken())
}
//
// // Retrieve the access token from local storage.
export const getAccessToken = (): JWTResponse => {
  const accessToken = localStorage.getItem("accessToken")
  if (!accessToken) {
    throw new Error("Access token not found")
  }
  return { accessToken } as JWTResponse
}

// Handle the user login process.

export const login = (formData: LoginPayload): Promise<void> => {
  return postLogin(formData)
    .then((e) => {
      // console.log(json)
      setAccessToken({ accessToken: e })
      console.log("Succesvol ingelogd")
      // Reset form and redirect
    })
    .catch((error) => {
      throw new Error(error instanceof Error ? error.message : String(error))
    })
}

// Clear the access token from local storage, effectively logging out the user.
export const logout = (): void => {
  localStorage.removeItem("accessToken")
  window.location.href = "../"
}

export const verifyAccessToken = (): null | DecodedToken => {
  try {
    const { accessToken } = getAccessToken()
    return accessToken ? jwtDecode<DecodedToken>(accessToken) : null
  } catch (error) {
    console.error("Error decoding token:", error)
    return null
  }
}

// Check if the user has a specific role based on the decoded token.
export const hasRole = (role: Role): boolean => {
  const decodedToken = verifyAccessToken()
  return decodedToken ? decodedToken.roles.includes(role) : false
}

export const refreshAccessToken = async (): Promise<void> => {
  // 1. Make a POST request to the server's refresh token endpoint.
  const refreshToken = localStorage.getItem("refreshToken") || ""
  try {
    const accessToken = await postRefreshToken({ refreshToken })
    setAccessToken({ accessToken })
  } catch (error) {
    throw new Error(error instanceof Error ? error.message : String(error))
  }
  // 2. Don't forget credentials: 'include' for the request!
  // 3. Check if the response is okay; otherwise, throw an error.
  // 4. Store the new access token in the application state or local storage.
}

export const postRefreshToken = function (
  payload: RefreshTokenPayload,
): Promise<string> {
  return fetch(`${apiUrl}/refresh-token/`, {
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
