import { LoginPayload, postLogin } from "../service.ts"
import { DecodedToken, JWTResponse, Role } from "../types"
import { jwtDecode } from "jwt-decode"
//
// // Save the received access token to local storage.
export const setAccessToken = (data: JWTResponse): void => {
  localStorage.setItem("accessToken", data.accessToken)
}
//
// // Retrieve the access token from local storage.
export const getAccessToken = (): JWTResponse => {
  const accessToken = localStorage.getItem("accessToken")
  if (!accessToken) {
    throw new Error("Access token not found")
  }
  return JSON.parse(accessToken) as JWTResponse
}

// Handle the user login process.

export const login = (formData: LoginPayload): Promise<void> => {
  return postLogin(formData)
    .then((e) => {
      // console.log(json)
      console.log("Succesvol ingelogd")
      setAccessToken({ accessToken: e })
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
  const { accessToken } = getAccessToken()
  return accessToken ? jwtDecode<DecodedToken>(accessToken) : null
}

// Check if the user has a specific role based on the decoded token.
export const hasRole = (role: Role): boolean => {
  const decodedToken = verifyAccessToken()
  return decodedToken ? decodedToken.roles === role : false
}
