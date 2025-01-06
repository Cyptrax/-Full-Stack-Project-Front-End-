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

export const addRental = function (payload: RentalPayload): Promise<string> {
  return fetch(`http://localhost:8080/api/addrental/`, {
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

export const addSale = function (payload: SalePayload): Promise<string> {
  return fetch(`http://localhost:8080/api/addsale/`, {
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
  return fetch(`http://localhost:8080/api/addauction/`, {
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
