// src/ts/types.ts

export interface ApiResponse<T> {
  message: string
  data: T
}

export interface ErrorResponse {
  message: string
}

export interface Item {
  item_id: number
  user_id: number
  name: string
  description: string | null
  price: number | null
  photo: string | null
  item_type: "auction" | "sale" | "rental"
  status: "active" | "completed" | "rented"
  created_at: string
  favorite_count?: number
  end_date?: string
  rental_count?: number
}

export interface SalesItem {
  item_id: number
  user_id: number
  name: string
  description: string | null
  price: number | null
  photo: string | null
  item_type: "auction" | "sale" | "rental"
  status: "active" | "completed" | "rented"
  categorie: string
  created_at: string
  favorite_count?: number
  end_date?: string
  rental_count?: number
}
export interface RentalItem {
  rental_id: number
  item_id: number
  user_id: number
  name: string
  description: string | null
  photo: string | null
  price: number | null
  price_per_day: number | null
  price_per_week: number | null
  price_per_month: number | null
  item_type: "auction" | "sale" | "rental"
  deposit: number | null
  status: "active" | "completed" | "rented"
  max_rental_period: number | null
  categorie: string
  created_at: string
  favorite_count?: number
  end_date?: string
  rental_count?: number
}

export interface User {
  user_id: number
  username: string
  email: string
  "account-type": "beheerder" | "user"
  // Add other fields as necessary
}

export type Role = "user" | "beheerder"

export interface DecodedToken {
  iat: number
  exp: number
  sub: number
  username: string
  roles: Role[] // Changed from Role to Role[]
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

export interface Category {
  category_id: number
  name: string
}

export interface CategoriesResponse {
  message: string
  data: Category[]
}

export interface SearchResponse {
  items: Item[]
}

export interface FavoritesResponse {
  message: string
  favorites: Item[]
}
