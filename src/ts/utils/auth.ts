import { LoginPayload, postLogin } from "../service.ts"
// import { DecodedToken, JWTResponse, Role } from "../types"
//
// // Save the received access token to local storage.
// const setAccessToken = (data: JWTResponse) => {
//   // ...
// }
//
// // Retrieve the access token from local storage.
// export const getAccessToken = (): JWTResponse => {
//   // ...
// }

// Handle the user login process.

export const login = (formData: LoginPayload): Promise<void> => {
  return postLogin(formData)
    .then(() => {
      // console.log(json)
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
