export interface LoginResponse {
  message: string
  data: string
}

export interface RegisterResponse {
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
  const response = await fetch(`http://localhost:8080/api/login/`, {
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
  return fetch(`http://localhost:8080/api/register/`, {
    method: "POST",
    body: JSON.stringify(payload),
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  })
    .then(async (r) => {
      if (!r.ok) {
        const error = (await r.json()) as RegisterResponse
        throw new Error(error.message)
      } else return (await r.json()) as RegisterResponse
    })
    .then((r: RegisterResponse) => r.data)
}
