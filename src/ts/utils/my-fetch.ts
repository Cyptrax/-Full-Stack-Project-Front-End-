// Filename: my-fetch.ts
import {
  getAccessToken,
  refreshAccessToken,
  verifyAccessToken,
} from "./auth.ts"

export const myFetch = async (
  url: RequestInfo | string,
  init: RequestInit = {},
): Promise<Response> => {
  const decodedToken = verifyAccessToken()
  if (!decodedToken) {
    throw new Error("No access token found")
  }

  const currentTimeInSeconds = Math.floor(Date.now() / 1000)
  if (decodedToken?.exp - 60 < currentTimeInSeconds) {
    await refreshAccessToken().catch(() => {
      // todo: "log out" and redirect?
      location.assign("../logout/")
    })
  }
  // add the Authorizatoin header,
  // keep the rest
  init.headers = {
    ...init.headers,
    Authorization: `Bearer ${getAccessToken().accessToken}`,
  }

  return fetch(url, init)
}
