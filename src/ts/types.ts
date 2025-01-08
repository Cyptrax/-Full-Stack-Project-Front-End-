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
