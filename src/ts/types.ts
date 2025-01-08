interface IdNameObject {
  id: number
  name: string
}

export interface Task extends IdNameObject {
  priority: string
}

export type Role = "user" | "beheerder"

export interface DecodedToken {
  iat: number
  exp: number
  sub: number
  username: string
  roles: Role
}

export interface JWTResponse {
  accessToken: string
}

export interface Product {
  test: string
}

export interface RefreshTokenPayload {
  refreshToken: string
}
