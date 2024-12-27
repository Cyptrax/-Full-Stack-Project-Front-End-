export interface LoginResponse {
  message: string
  data: string
}

export interface LoginPayload {
  email: string
  password: string
}

export const postLogin = function (payload: LoginPayload): Promise<string> {
  return fetch(`http://localhost:8080/api/login/`, {
    method: "POST",
    body: JSON.stringify(payload),
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  })
    .then(async (r) => {
      if (!r.ok) {
        const error = (await r.json()) as LoginResponse
        throw new Error(error.message)
      } else return (await r.json()) as LoginResponse
    })
    .then((r: LoginResponse) => r.data)
}

export function getUsername(): string | null {
  return localStorage.getItem("username")
}
